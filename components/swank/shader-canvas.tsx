import * as React from "react"

import { CanvasStage, toRgb, type Draw } from "@/components/swank/canvas-stage"

export type BackdropProps = {
  /** Three CSS colors. */
  colors?: [string, string, string]
  /** 1 is the normal pace, 0 stands still. */
  speed?: number
  className?: string
}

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
// A see-through color. On dark it glows toward white where it is strong, on light it deepens like ink.
vec4 glow(vec3 color, float amount) {
  float a = 1. - exp(-max(amount, 0.));
  float core = smoothstep(.65, 1., a);
  color = uDark > .5 ? mix(color, vec3(1), core * .8) : pow(color, vec3(1. + core * 1.8));
  return vec4(color * a, a);
}
vec4 solid(vec3 color) { return vec4(clamp(color, 0., 1.), 1.); }
`

const main = /* glsl */ `
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  vec2 p = (gl_FragCoord.xy * 2. - uSize) / min(uSize.x, uSize.y);
  vec4 color = draw(uv, p);
  gl_FragColor = color + (hash(gl_FragCoord.xy) - .5) / 255. * color.a;
}
`

type Program = { program: WebGLProgram; at: (name: string) => WebGLUniformLocation | null }
type Shared = { gl: WebGLRenderingContext; canvas: HTMLCanvasElement; programs: Map<string, Program | null> }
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
  return (shared = { gl, canvas, programs: new Map() })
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

/**
 * Runs a fragment shader as a background. `fragment` defines `vec4 draw(vec2 uv, vec2 p)` and returns a
 * premultiplied color: `uv` runs from 0 to 1, and `p` is centered with the shorter side from -1 to 1.
 */
export function ShaderCanvas({
  fragment,
  colors = ["#6366f1", "#a855f7", "#f0abfc"],
  speed = 1,
  uniforms,
  maxPixels = 900_000,
  className,
}: BackdropProps & { fragment: string; uniforms?: Record<string, number>; maxPixels?: number }) {
  const live = React.useRef({ colors, speed, uniforms })
  React.useEffect(() => {
    live.current = { colors, speed, uniforms }
  })

  const create = (): Draw => {
    const eased = { x: 0.5, y: 0.5, hover: 0 }
    let clock: number | undefined
    let key = ""
    let rgb: number[][] = []
    return ({ ctx, width, height, time, delta, pointer, dark, still }) => {
      const { colors, speed, uniforms } = still ? { colors: live.current.colors, speed: 1, uniforms: live.current.uniforms } : live.current
      clock = still ? time : (clock ?? 6) + delta * speed
      if (key !== colors.join()) {
        key = colors.join()
        rgb = colors.map(toRgb)
      }
      const follow = 1 - Math.exp(-delta * 5)
      if (pointer.over) {
        eased.x += (pointer.x / width - eased.x) * follow
        eased.y += (1 - pointer.y / height - eased.y) * follow
      }
      eased.hover += ((pointer.over ? 1 : 0) - eased.hover) * follow

      const target = open()
      const built = target && build(target, fragment)
      if (!target || !built) {
        const fill = ctx.createLinearGradient(0, 0, width, height)
        colors.forEach((color, i) => fill.addColorStop(i / (colors.length - 1), color))
        ctx.globalAlpha = 0.35
        ctx.fillStyle = fill
        ctx.fillRect(0, 0, width, height)
        return
      }
      const { gl, canvas } = target
      const [w, h] = [ctx.canvas.width, ctx.canvas.height]
      if (canvas.width < w) canvas.width = w
      if (canvas.height < h) canvas.height = h
      gl.viewport(0, 0, w, h)
      gl.useProgram(built.program)
      gl.uniform2f(built.at("uSize"), w, h)
      gl.uniform2f(built.at("uPointer"), eased.x, eased.y)
      gl.uniform1f(built.at("uHover"), eased.hover)
      gl.uniform1f(built.at("uTime"), clock)
      gl.uniform1f(built.at("uDark"), dark ? 1 : 0)
      ;["uA", "uB", "uC"].forEach((name, i) => gl.uniform3fv(built.at(name), rgb[i] ?? rgb[0]))
      for (const name in uniforms) gl.uniform1f(built.at(name), uniforms[name])
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      ctx.drawImage(canvas, 0, canvas.height - h, w, h, 0, 0, width, height)
    }
  }
  return <CanvasStage create={create} maxPixels={maxPixels} className={className} />
}
