import * as React from "react"

import { CanvasStage, toRgb, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

export type { BackdropProps }

const prelude = /* glsl */ `
precision highp float;
uniform vec2 uSize, uPointer;
uniform float uTime, uDark, uHover;
uniform vec3 uA, uB, uC;
#define PI 3.14159265
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 hash2(vec2 p) { return vec2(hash(p), hash(p + 17.7)); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
float fbm(vec2 p) {
  float sum = 0., size = .5;
  for (int i = 0; i < 5; i++) { sum += size * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; size *= .5; }
  return sum;
}
mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
vec3 ramp(float t) { t = clamp(t, 0., 1.); return t < .5 ? mix(uA, uB, t * 2.) : mix(uB, uC, t * 2. - 1.); }
// Light with no paper behind it. On dark it adds up like a lamp and burns toward white, on light it soaks in like ink.
vec4 glow(vec3 color, float amount) {
  amount = max(amount, 0.);
  if (uDark > .5) {
    float top = max(max(color.r, max(color.g, color.b)), .01);
    // Dim light keeps its hue, so pale colors do not fade out through grey.
    vec3 light = 1. - exp(-(color * pow(color / top, vec3(1.3)) + .03) * amount * 1.3);
    return vec4(light, max(light.r, max(light.g, light.b)));
  }
  // Pale colors would vanish on white, so they keep their hue and gain depth.
  vec3 soak = 1. - color;
  soak *= max(1., .52 / max(max(soak.r, max(soak.g, soak.b)), .03));
  vec3 paper = exp(-soak * amount);
  float least = min(paper.r, min(paper.g, paper.b));
  return vec4(paper - least, 1. - least);
}
// A picture that covers the box. Pass uImageA with uRatioA, or uImageB with uRatioB.
uniform sampler2D uImageA, uImageB;
uniform float uRatioA, uRatioB;
vec4 photo(sampler2D image, float ratio, vec2 uv) {
  float box = uSize.x / uSize.y;
  vec2 fit = box > ratio ? vec2(1., ratio / box) : vec2(box / ratio, 1.);
  return texture2D(image, (uv - .5) * fit + .5);
}
vec4 solid(vec3 color) { return vec4(clamp(color, 0., 1.), 1.); }
`

const main = /* glsl */ `
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  vec2 p = (gl_FragCoord.xy * 2. - uSize) / min(uSize.x, uSize.y);
  vec4 color = draw(uv, p);
  // Grain finer than one step of color, so long fades show no bands. The alpha gets its own, or white paper would cancel it.
  vec2 grain = hash2(gl_FragCoord.xy) + hash2(gl_FragCoord.xy + 41.3) - 1.;
  gl_FragColor = clamp(color + vec4(grain.xxx, grain.y) / 255. * smoothstep(0., .01, color.a), 0., 1.);
}
`

type Program = { program: WebGLProgram; at: (name: string) => WebGLUniformLocation | null }
type Picture = { image: HTMLImageElement; texture: WebGLTexture | null; failed: boolean; users: number }
type Shared = { gl: WebGLRenderingContext; canvas: HTMLCanvasElement; programs: Map<string, Program | null>; pictures: Map<string, Picture> }
let shared: Shared | null | undefined

/** One WebGL context for the whole page, since browsers allow only a few. Each canvas gets a copy of its frame. */
function open(): Shared | null {
  if (shared !== undefined) return shared
  const canvas = document.createElement("canvas")
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false })
  if (!gl) return (shared = null)
  canvas.addEventListener("webglcontextlost", () => (shared = undefined))
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  return (shared = { gl, canvas, programs: new Map(), pictures: new Map() })
}

function build({ gl, programs }: Shared, fragment: string) {
  if (programs.has(fragment)) return programs.get(fragment)!
  const program = gl.createProgram()!
  const add = (type: number, source: string) => {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(shader))
    gl.attachShader(program, shader)
  }
  add(gl.VERTEX_SHADER, "attribute vec2 a; void main() { gl_Position = vec4(a, 0, 1); }")
  add(gl.FRAGMENT_SHADER, prelude + fragment + main)
  gl.bindAttribLocation(program, 0, "a")
  gl.linkProgram(program)
  const places = new Map<string, WebGLUniformLocation | null>()
  const at = (name: string) => {
    if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name))
    return places.get(name)!
  }
  const built = gl.getProgramParameter(program, gl.LINK_STATUS) ? { program, at } : null
  programs.set(fragment, built)
  return built
}

/** Binds a picture and returns its shape, or null while it loads. */
function bind({ gl, pictures }: Shared, src: string, slot: number) {
  let picture = pictures.get(src)
  if (!picture) {
    const image = new Image()
    picture = { image, texture: null, failed: false, users: 0 }
    pictures.set(src, picture)
    image.crossOrigin = "anonymous"
    image.onerror = () => (pictures.get(src)!.failed = true)
    image.src = src
  }
  const { image } = picture
  if (picture.failed || !image.complete || !image.naturalWidth) return null
  gl.activeTexture(gl.TEXTURE0 + slot)
  if (picture.texture) gl.bindTexture(gl.TEXTURE_2D, picture.texture)
  else {
    picture.texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, picture.texture)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  }
  return image.naturalWidth / image.naturalHeight
}

/** Frees pictures that no canvas uses any more. */
function release(sources: string[]) {
  if (!shared) return
  for (const src of sources) {
    const picture = shared.pictures.get(src)
    if (!picture || --picture.users > 0) continue
    shared.gl.deleteTexture(picture.texture)
    shared.pictures.delete(src)
  }
}

/** A number, or a list of two or three for a vec2 or vec3. */
export type Uniforms = Record<string, number | number[]>

function paint({ gl, canvas }: Shared, { program, at }: Program, ctx: CanvasRenderingContext2D, width: number, height: number, uniforms: Uniforms) {
  const [w, h] = [ctx.canvas.width, ctx.canvas.height]
  if (canvas.width < w) canvas.width = w
  if (canvas.height < h) canvas.height = h
  gl.viewport(0, 0, w, h)
  gl.useProgram(program)
  gl.uniform1i(at("uImageA"), 0)
  gl.uniform1i(at("uImageB"), 1)
  gl.uniform2f(at("uSize"), w, h)
  for (const name in uniforms) {
    const value = uniforms[name]
    if (typeof value === "number") gl.uniform1f(at(name), value)
    else if (value.length === 2) gl.uniform2fv(at(name), value)
    else gl.uniform3fv(at(name), value)
  }
  gl.drawArrays(gl.TRIANGLES, 0, 3)
  ctx.drawImage(canvas, 0, canvas.height - h, w, h, 0, 0, width, height)
}

/** Draws one frame of a shader into a 2D canvas, for pieces that repaint only when something moves. False without WebGL. */
export function paintShader(ctx: CanvasRenderingContext2D, fragment: string, uniforms: Uniforms) {
  const target = open()
  const built = target && build(target, fragment)
  if (!target || !built) return false
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  paint(target, built, ctx, ctx.canvas.width, ctx.canvas.height, uniforms)
  return true
}

/**
 * Runs a fragment shader as a background. `fragment` defines `vec4 draw(vec2 uv, vec2 p)` and returns a
 * premultiplied color: `uv` runs from 0 to 1, and `p` is centered with the shorter side from -1 to 1. Declare
 * `uniform vec3 uInk` to read the text color.
 */
export function ShaderCanvas({
  fragment,
  colors = ["#6366f1", "#a855f7", "#f0abfc"],
  speed = 1,
  uniforms,
  images,
  maxPixels = 900_000,
  className,
}: BackdropProps & {
  fragment: string
  /** Read again on every frame, so you can change the values in place. */
  uniforms?: Uniforms
  /** Up to two pictures for photo(uImageA, uRatioA, uv) and photo(uImageB, uRatioB, uv). Nothing is drawn until they load. */
  images?: string[]
  maxPixels?: number
}) {
  const live = React.useRef({ colors, speed, uniforms, images })
  React.useEffect(() => {
    live.current = { colors, speed, uniforms, images }
  })
  const held = React.useRef(new Set<string>())
  React.useEffect(() => {
    const mine = held.current
    return () => {
      release([...mine])
      mine.clear()
    }
  }, [])

  // Under reduced motion nothing repaints on its own, so a loaded picture asks for one more frame.
  const [, setReady] = React.useState(0)

  const create = (): Draw => {
    const eased = { x: 0.5, y: 0.5, hover: 0 }
    let clock: number | undefined
    let key = ""
    let rgb: number[][] = []
    let [text, ink] = ["", [0, 0, 0]]
    const ratios = [1, 1]
    return ({ ctx, width, height, time, delta, pointer, dark, color, still }) => {
      const { colors, uniforms, images } = live.current
      const speed = still ? 1 : live.current.speed
      clock = still ? time : (clock ?? 6) + delta * speed
      if (key !== colors.join()) {
        key = colors.join()
        rgb = colors.map(toRgb)
      }
      if (text !== color) ink = toRgb((text = color))
      const follow = 1 - Math.exp(-delta * 5)
      if (pointer.over) {
        eased.x += (pointer.x / width - eased.x) * follow
        eased.y += (1 - pointer.y / height - eased.y) * follow
      }
      eased.hover += ((pointer.over ? 1 : 0) - eased.hover) * follow

      const target = open()
      const built = target && build(target, fragment)
      if (images && (!target || !built)) return
      if (!target || !built) {
        const fill = ctx.createLinearGradient(0, 0, width, height)
        colors.forEach((color, i) => fill.addColorStop(i / (colors.length - 1), color))
        ctx.globalAlpha = 0.35
        ctx.fillStyle = fill
        ctx.fillRect(0, 0, width, height)
        return
      }
      for (const [slot, src] of (images ?? []).slice(0, 2).entries()) {
        const ratio = bind(target, src, slot)
        if (!held.current.has(src)) {
          held.current.add(src)
          target.pictures.get(src)!.users++
        }
        if (ratio === null) {
          if (still) target.pictures.get(src)!.image.addEventListener("load", () => setReady((now) => now + 1), { once: true })
          return
        }
        ratios[slot] = ratio
      }
      paint(target, built, ctx, width, height, {
        ...uniforms,
        ...(images && { uRatioA: ratios[0], uRatioB: ratios[1] }),
        uPointer: [eased.x, eased.y],
        uHover: eased.hover,
        uTime: clock,
        uDark: dark ? 1 : 0,
        uA: rgb[0],
        uB: rgb[1] ?? rgb[0],
        uC: rgb[2] ?? rgb[0],
        uInk: ink,
      })
    }
  }
  return <CanvasStage create={create} maxPixels={maxPixels} className={className} />
}
