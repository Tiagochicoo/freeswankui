import * as React from "react"

import { toRgb } from "@/components/swank/canvas-stage"
import { paintShader } from "@/components/swank/shader-canvas"
import { cn } from "@/lib/utils"

/** Everything is measured in millimeters. The camera stands `far` away from the middle of the phone. */
const body = { width: 71.9, height: 150, depth: 8.75, edge: 2.65, radius: 13.2 }
const far = 520
/** How much larger than the phone the picture is, to leave room for corners that come closer. */
const room = [1.24, 1.14]

const finishes = { black: "#303135", silver: "#cfd0d3", glacier: "#a3c0d6", burgundy: "#6a1c30" }

const phone = /* glsl */ `
uniform vec3 uAxisX, uAxisY, uAxisZ;
uniform vec2 uView;
uniform float uFar;

float slab(vec2 p, vec2 size, float r) { p = abs(p) - size + r; return length(max(p, 0.)) + min(max(p.x, p.y), 0.) - r; }
// A flat shape given a thickness and soft edges.
float raise(float d, float z, float h, float r) { vec2 q = vec2(d, abs(z) - h) + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float melt(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float pill(vec2 p, float reach, float r) { p.x -= clamp(p.x, -reach, reach); return length(p) - r; }

float outline(vec2 p) { return slab(p, vec2(35.95, 75.), 13.2); }
float plateau(vec2 p) { return slab(p - vec2(0., 51.3), vec2(33.2, 20.9), 17.5); }
float inlay(vec2 p) { return slab(p - vec2(0., -21.4), vec2(32., 49.6), 9.4); }
vec2 lens(vec2 p) {
  vec2 a = p - vec2(20.6, 61.2), b = p - vec2(20.6, 41.4), c = p - vec2(2.9, 51.3);
  vec2 best = dot(a, a) < dot(b, b) ? a : b;
  return dot(c, c) < dot(best, best) ? c : best;
}
// Distance to the nearest button on the side p is on, seen from that side.
float buttons(vec3 p) {
  vec2 q = p.yz;
  if (p.x < 0.) return min(pill(q - vec2(42.5, 0.), 2.6, 1.55), min(pill(q - vec2(28.6, 0.), 4.2, 1.55), pill(q - vec2(15.2, 0.), 4.2, 1.55)));
  return pill(q - vec2(22.4, 0.), 7.6, 1.55);
}
float control(vec3 p) { return p.x > 0. ? pill(p.yz - vec2(-22.5, 0.), 7.4, 1.6) : 9.; }

float scene(vec3 p) {
  float d = raise(outline(p.xy), p.z, 4.375, 1.7);
  if (p.z < 0.) {
    d = melt(d, raise(plateau(p.xy), p.z + 3.5, 3.55, 1.1), 2.2);
    d = min(d, raise(length(lens(p.xy)) - 8.3, p.z + 5., 3.45, .7));
  }
  if (abs(p.x) > 34.) d = min(d, raise(buttons(p), abs(p.x) - 35.4, 1., .35));
  return d;
}
vec3 normal(vec3 p) {
  vec2 e = vec2(.02, -.02);
  return normalize(e.xyy * scene(p + e.xyy) + e.yyx * scene(p + e.yyx) + e.yxy * scene(p + e.yxy) + e.xxx * scene(p + e.xxx));
}

// The studio: soft boxes around the camera. "blur" is how rough the surface is.
float lamp(vec2 at, vec2 middle, vec2 size, float blur) {
  vec2 q = abs(at - middle) - size;
  return smoothstep(blur, -blur, q.x) * smoothstep(blur, -blur, q.y);
}
vec3 studio(vec3 d, float blur) {
  vec2 at = vec2(atan(d.x, d.z), asin(clamp(d.y, -1., 1.)));
  float light = .1 + .16 * smoothstep(-1.2, 1.4, at.y);
  light += 1.5 * lamp(at, vec2(-1.25, .25), vec2(.34, .85), .06 + blur);
  light += 1.15 * lamp(at, vec2(1.5, .1), vec2(.2, 1.), .06 + blur);
  light += .85 * lamp(at, vec2(.35, 1.05), vec2(1.1, .22), .06 + blur);
  light += .5 * lamp(at, vec2(-.45, .5), vec2(.3, .5), .12 + blur);
  light += .5 * lamp(at, vec2(-2.7, .2), vec2(.25, .9), .1 + blur) + .5 * lamp(at, vec2(2.6, .3), vec2(.3, .8), .1 + blur);
  return light * mix(vec3(1.02, 1., .97), vec3(.95, .98, 1.05), smoothstep(-1., 1., d.x));
}
vec3 metal(vec3 color, vec3 n, vec3 v, vec3 r) {
  float rim = pow(1. - max(dot(n, v), 0.), 4.);
  vec3 soft = studio(n, .75);
  return color * (soft * .75 + studio(r, .42) * .8 + .06) + studio(r, .3) * (.03 + .2 * rim);
}

vec4 draw(vec2 uv, vec2 _p) {
  vec3 eye = vec3(0., 0., uFar);
  vec3 ray = normalize(vec3((uv - .5) * uView, 0.) - eye);
  float px = uView.x / uSize.x;
  // Turn the ray instead of the phone.
  vec3 o = vec3(dot(uAxisX, eye), dot(uAxisY, eye), dot(uAxisZ, eye));
  vec3 d = vec3(dot(uAxisX, ray), dot(uAxisY, ray), dot(uAxisZ, ray));

  vec3 near = (-sign(d) * vec3(37.5, 76., 9.) - o) / d, away = (sign(d) * vec3(37.5, 76., 9.) - o) / d;
  float t = max(near.x, max(near.y, near.z)), end = min(away.x, min(away.y, away.z));
  if (t > end) return vec4(0.);
  float closest = 1e3, at = t;
  for (int i = 0; i < 72; i++) {
    float gap = scene(o + d * t);
    if (gap < closest) { closest = gap; at = t; }
    if (gap < .004 || t > end) break;
    t += gap;
  }
  float cover = 1. - smoothstep(0., px, closest);
  if (cover <= 0.) return vec4(0.);

  vec3 p = o + d * at, n = normal(p), v = -d;
  px /= max(abs(dot(n, v)), .12);
  vec3 r = reflect(d, n);
  // Back to the room for the light.
  mat3 turn = mat3(uAxisX, uAxisY, uAxisZ);
  vec3 wn = turn * n, wv = turn * v, wr = turn * r;
  // The lights stand close, so they slide across flat faces instead of filling them evenly.
  vec3 spread = turn * vec3(p.xy * vec2(.011, .0085), 0.);
  wr = normalize(wr + spread);
  wn = normalize(wn + spread * .8);
  float fresnel = .04 + .96 * pow(1. - max(dot(n, v), 0.), 5.);
  vec3 sharp = studio(wr, 0.);
  vec3 tone = pow(uA, vec3(2.2)), glass = pow(uB, vec3(2.2)), trim = pow(uC, vec3(2.2));
  #define EDGE(x) smoothstep(-px * .6, px * .6, x)

  vec3 color = metal(tone, wn, wv, wr);
  float alpha = 1.;
  float rim = outline(p.xy);

  if (p.z > 4.2 && n.z > .6) {
    // Cover glass: a black border around the display, which stays clear for the page underneath.
    float inside = 1. - EDGE(rim + 1.15);
    vec3 border = vec3(.004) + sharp * fresnel * .45;
    float slit = 1. - EDGE(pill(p.xy - vec2(0., 73.55), 5.4, .28));
    border = mix(border, vec3(.02) + .02 * sin(p.x * 14.), slit);
    float display = 1. - EDGE(rim + 2.65);
    vec2 q = p.xy - vec2(0., 66.75);
    float island = 1. - EDGE(pill(q, 4.25, 2.95));
    vec2 eyeAt = q - vec2(4.2, 0.);
    float camera = length(eyeAt);
    vec3 pupil = mix(vec3(.012, .016, .03), vec3(.05, .07, .16), smoothstep(1.5, .2, length(eyeAt - vec2(.35, -.4))));
    pupil += vec3(.35, .4, .6) * (1. - EDGE(length(eyeAt + vec2(.5, -.5)) - .22));
    vec3 cutout = mix(vec3(.0025), pupil, 1. - EDGE(camera - 1.45)) + sharp * fresnel * .25;
    float sheet = display * (1. - island);
    color = mix(color, mix(border, cutout, island), inside);
    // The seam between glass and metal.
    color *= 1. - .85 * (1. - smoothstep(.0, .16 + px, abs(rim + 1.15)));
    vec3 shine = sharp * sharp * fresnel * .08;
    alpha = 1. - sheet;
    color = mix(color, shine, sheet);
    alpha += sheet * min(.5, pow(max(shine.r, shine.b), .6) * .5);
  } else if (p.z < -4.2) {
    vec2 q = lens(p.xy);
    float ring = length(q);
    float raised = plateau(p.xy);
    if (ring < 8.5) {
      vec2 lean = v.xy / max(-v.z, .25);
      vec3 rimmed = metal(trim, wn, wv, wr) * .9 + sharp * .1;
      vec2 deep = q - lean * 1.6, deeper = q - lean * 3.2;
      vec3 barrel = vec3(.006);
      barrel += vec3(.05) * (1. - smoothstep(.0, .16 + px, abs(length(deep) - 5.7)));
      barrel += vec3(.03) * (1. - smoothstep(.0, .12 + px, abs(length(deep) - 4.6)));
      float core = length(deeper);
      vec3 coat = mix(vec3(.02, .035, .09), vec3(.07, .03, .1), smoothstep(-3., 3., deeper.x + deeper.y));
      coat += vec3(.05, .16, .14) * smoothstep(2.6, .4, length(deeper - vec2(-1.2, 1.3)));
      // Six blades around the opening of the main camera.
      if (p.y > 52. && p.x > 11.) {
        float a = mod(atan(deeper.y, deeper.x) + .4, PI / 3.) - PI / 6.;
        coat = mix(coat * .35, coat + vec3(.012), smoothstep(-px, px, core * cos(a) - 1.7));
      }
      barrel = mix(barrel, coat, 1. - smoothstep(3.5, 3.6 + px, core));
      barrel += vec3(.5, .55, .7) * (1. - smoothstep(.2, .75, length(q - lean * 2. - vec2(2.1, 2.3)))) * .55;
      barrel += sharp * fresnel * .45;
      color = mix(barrel, rimmed, EDGE(ring - 7.));
      color *= 1. - .7 * (1. - smoothstep(0., .14 + px, abs(ring - 7.)));
    } else if (raised < .5) {
      // The groove where the lenses meet the plateau, then flash, microphone and depth sensor.
      color *= 1. - .55 * smoothstep(1.5, 0., ring - 8.3);
      vec2 s = p.xy - vec2(-23.4, 51.3);
      float flash = length(s - vec2(0., 9.9)), depth = length(s + vec2(0., 9.9)), mic = length(s);
      vec3 bulb = mix(vec3(.95, .82, .55), vec3(1., .97, .88), .5 + .5 * sin(s.x * 4.2) * sin(s.y * 4.2)) * (.5 + .4 * studio(wn, .8).x) + sharp * .15;
      color = mix(color, bulb, 1. - EDGE(flash - 3.1));
      color *= 1. - .5 * (1. - smoothstep(0., .14 + px, abs(flash - 3.1)));
      color = mix(color, vec3(.006) + sharp * fresnel * .3, 1. - EDGE(depth - 3.1));
      color = mix(color, vec3(.01), 1. - EDGE(mic - .55));
    } else {
      float window = inlay(p.xy);
      vec3 pane = glass * (studio(wn, .8) * 1.15 + studio(wr, .35) * .75 + .06) + studio(wr, .16) * fresnel * .22;
      color = mix(color, pane, 1. - EDGE(window));
      color *= 1. - .45 * (1. - smoothstep(0., .1 + px, abs(window)));
    }
  } else {
    // The band: buttons, camera control, antenna lines, and the port with its speakers.
    if (abs(n.x) > .5) {
      float gap = buttons(p);
      color *= 1. - .7 * (1. - smoothstep(0., .12 + px, abs(gap - .04))) * step(abs(p.x), 36.15);
      float touch = control(p);
      color = mix(color, tone * (studio(wn, .7) * .55) + sharp * (fresnel + .05), 1. - EDGE(touch));
      color *= 1. - .6 * (1. - smoothstep(0., .12 + px, abs(touch)));
      float band = min(abs(p.y + 58.5), abs(p.y - 59.));
      color = mix(color, tone * studio(wn, .9) * .8 + .015, (1. - EDGE(band - .5)) * .8);
    }
    if (n.y < -.5) {
      float port = pill(p.xz, 3.1, 1.35);
      vec2 h = vec2(abs(p.x) - 17., p.z);
      h.x -= clamp(floor(h.x / 2.6 + .5), -2., 2.) * 2.6;
      float hole = min(length(h) - .72, length(vec2(abs(p.x) - 7.4, p.z)) - .62);
      color = mix(color, vec3(.004), 1. - EDGE(min(port, hole)));
      color += .12 * (1. - smoothstep(0., .1 + px, abs(port - .15)));
    }
  }
  color = pow(color / (1. + max(color - .75, 0.) * .55), vec3(1. / 2.2));
  color = clamp(color, 0., 1.) * (alpha < 1. ? smoothstep(0., .02, alpha) : 1.);
  return vec4(color, clamp(alpha, 0., 1.)) * cover;
}
`

const mix = (from: number[], to: number, amount: number) => from.map((part) => part + (to - part) * amount)

export type PhoneFrameProps = React.ComponentProps<"div"> & {
  /** Degrees it is turned to the side at rest. 180 shows the back. */
  turn?: number
  /** Degrees it leans back at rest. */
  tilt?: number
  /** Degrees it is rolled to the side at rest. */
  roll?: number
  /** The color of the body: one of four finishes or any CSS color. */
  finish?: keyof typeof finishes | (string & {})
  /** Lays the screen out at this width in pixels and scales it to fit. A real one is 402 wide. */
  screenWidth?: number
  /** Adds a status bar with this time. */
  time?: string
  /** Leans toward the pointer, and turns when dragged or with the arrow keys. */
  interactive?: boolean
}

/**
 * A phone modeled in 3D, with your screenshot or live page on its screen. The body is drawn around the page,
 * so what is on the screen stays sharp, selectable and clickable.
 */
export function PhoneFrame({
  turn = 0,
  tilt = 4,
  roll = 0,
  finish = "black",
  screenWidth,
  time,
  interactive = true,
  className,
  style,
  children,
  "aria-label": label = "Phone",
  ...props
}: PhoneFrameProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const screen = React.useRef<HTMLDivElement>(null)
  const shade = React.useRef<HTMLDivElement>(null)
  const rest = React.useRef({ turn, tilt, roll, finish, interactive })
  const wake = React.useRef(() => {})

  React.useEffect(() => {
    rest.current = { turn, tilt, roll, finish, interactive }
    wake.current()
  }, [turn, tilt, roll, finish, interactive])

  React.useEffect(() => {
    const box = root.current!
    const picture = canvas.current!
    const ctx = picture.getContext("2d")
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    // Where it is, how fast it moves, and what the pointer adds to its resting place.
    const now = { turn: rest.current.turn, tilt: rest.current.tilt, roll: rest.current.roll }
    const pace = { turn: 0, tilt: 0, roll: 0 }
    const lean = { x: 0, y: 0 }
    let spun = 0
    let visible = false
    let frame = 0
    let last = 0
    let slow = 0
    let grip: { id: number; x: number; y: number; turn: number; tilt: number; active: boolean } | null = null
    let painted = ""

    const paint = (moving: boolean) => {
      const [a, b, c] = [now.tilt, now.turn, now.roll].map((angle) => (angle * Math.PI) / 180)
      const [sa, ca, sb, cb, sc, cc] = [Math.sin(a), Math.cos(a), Math.sin(b), Math.cos(b), Math.sin(c), Math.cos(c)]
      const pose = `rotateZ(${now.roll}deg) rotateX(${now.tilt}deg) rotateY(${now.turn}deg)`
      screen.current!.style.transform = `${pose} translateZ(${(body.depth / 2 / body.width) * 100}cqw)`
      shade.current!.style.transform = `translate(${-sb * 7}%, 5%) ${pose}`
      screen.current!.style.visibility = ca * cb > -0.05 ? "" : "hidden"
      if (!ctx) return
      const [width, height] = [picture.clientWidth, picture.clientHeight]
      if (!width) return
      // At rest it is drawn at twice the size for clean edges. Slower machines get a coarser picture while it moves.
      const density = Math.min(devicePixelRatio || 1, 2)
      const scale = Math.min(moving ? density * (slow > 5 ? 0.55 : 1) : 2, Math.sqrt(1_800_000 / (width * height)))
      const [w, h] = [Math.round(width * scale), Math.round(height * scale)]
      const key = [w, h, now.turn.toFixed(2), now.tilt.toFixed(2), now.roll.toFixed(2), rest.current.finish].join()
      if (key === painted) return
      if (picture.width !== w || picture.height !== h) Object.assign(picture, { width: w, height: h })
      const { finish } = rest.current
      const tone = toRgb(finishes[finish as keyof typeof finishes] ?? finish)
      const light = (tone[0] + tone[1] + tone[2]) / 3
      // Where the phone's own axes point, with y up: rolled after tilted after turned.
      const place = (x: number, y: number, z: number) => {
        const [x1, z1] = [x * cb + z * sb, z * cb - x * sb]
        const [y2, z2] = [y * ca + z1 * sa, z1 * ca - y * sa]
        return [x1 * cc + y2 * sc, y2 * cc - x1 * sc, z2]
      }
      const done = paintShader(ctx, phone, {
        uA: tone,
        uB: light > 0.5 ? mix(tone, 1, 0.12) : mix(tone, 0, 0.16),
        uC: light > 0.5 ? mix(tone, 0, 0.2) : mix(tone, 0.5, 0.12),
        uAxisX: place(1, 0, 0),
        uAxisY: place(0, 1, 0),
        uAxisZ: place(0, 0, 1),
        uView: [body.width * room[0], body.height * room[1]],
        uFar: far,
      })
      if (done) painted = key
    }

    const run = (stamp: number) => {
      const elapsed = last ? stamp - last : 16
      const delta = Math.min(elapsed, 40) / 1000
      last = stamp
      if (elapsed > 34) slow++
      else if (slow) slow -= 0.2
      const goal = {
        turn: rest.current.turn + spun + lean.x * 11,
        tilt: rest.current.tilt - lean.y * 8,
        roll: rest.current.roll,
      }
      let busy = false
      for (const part of ["turn", "tilt", "roll"] as const) {
        if (grip?.active && part !== "roll") {
          busy = true
          continue
        }
        const gap = goal[part] - now[part]
        if (motion.matches) {
          now[part] = goal[part]
          pace[part] = 0
          continue
        }
        pace[part] += (gap * 90 - pace[part] * 15) * delta
        now[part] += pace[part] * delta
        if (Math.abs(gap) > 0.02 || Math.abs(pace[part]) > 0.05) busy = true
        else now[part] = goal[part]
      }
      paint(busy)
      frame = visible && busy ? requestAnimationFrame(run) : 0
      if (!frame) last = 0
    }
    wake.current = () => {
      if (visible && !frame) frame = requestAnimationFrame(run)
    }

    const down = (event: PointerEvent) => {
      if (!rest.current.interactive || event.button || !event.isPrimary) return
      if ((event.target as Element).closest("input, textarea, select, [contenteditable]")) return
      grip = { id: event.pointerId, x: event.clientX, y: event.clientY, turn: now.turn, tilt: now.tilt, active: false }
    }
    const move = (event: PointerEvent) => {
      if (!rest.current.interactive) return
      if (grip?.id === event.pointerId) {
        const [x, y] = [event.clientX - grip.x, event.clientY - grip.y]
        if (!grip.active && Math.abs(x) > 6 && Math.abs(x) > Math.abs(y)) {
          grip.active = true
          box.setPointerCapture(event.pointerId)
          box.dataset.turning = ""
        }
        if (!grip.active) return
        const next = grip.turn + (x / box.clientWidth) * 150
        pace.turn = pace.turn * 0.7 + Math.max(-900, Math.min(900, (next - now.turn) * 60)) * 0.3
        now.turn = next
        now.tilt = Math.max(-50, Math.min(50, grip.tilt - (y / box.clientWidth) * 60))
        wake.current()
      } else if (event.pointerType === "mouse" && !motion.matches) {
        const area = box.getBoundingClientRect()
        lean.x = Math.max(-1, Math.min(1, ((event.clientX - area.left) / area.width) * 2 - 1))
        lean.y = Math.max(-1, Math.min(1, ((event.clientY - area.top) / area.height) * 2 - 1))
        wake.current()
      }
    }
    const up = (event: PointerEvent) => {
      if (grip?.id !== event.pointerId) return
      if (grip.active) {
        delete box.dataset.turning
        // Comes to rest on whichever side it was thrown to.
        spun = Math.round((now.turn + pace.turn * 0.15 - rest.current.turn) / 180) * 180
        lean.x = lean.y = 0
        // The release is not a click on the page.
        const stop = (click: MouseEvent) => {
          click.stopPropagation()
          click.preventDefault()
        }
        box.addEventListener("click", stop, { capture: true, once: true })
        setTimeout(() => box.removeEventListener("click", stop, { capture: true }))
      }
      grip = null
      wake.current()
    }
    const leave = () => {
      lean.x = lean.y = 0
      wake.current()
    }
    const key = (event: KeyboardEvent) => {
      if (event.target !== box || !rest.current.interactive) return
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") spun += event.key === "ArrowRight" ? 45 : -45
      else if (event.key === "Home" || event.key === "Escape") spun = Math.round(spun / 360) * 360
      else return
      event.preventDefault()
      wake.current()
    }

    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      wake.current()
    })
    const sizes = new ResizeObserver(() => wake.current())
    views.observe(box)
    sizes.observe(box)
    box.addEventListener("pointerdown", down)
    box.addEventListener("pointermove", move)
    box.addEventListener("pointerup", up)
    box.addEventListener("pointercancel", up)
    box.addEventListener("pointerleave", leave)
    box.addEventListener("keydown", key)
    return () => {
      cancelAnimationFrame(frame)
      wake.current = () => {}
      views.disconnect()
      sizes.disconnect()
      box.removeEventListener("pointerdown", down)
      box.removeEventListener("pointermove", move)
      box.removeEventListener("pointerup", up)
      box.removeEventListener("pointercancel", up)
      box.removeEventListener("pointerleave", leave)
      box.removeEventListener("keydown", key)
    }
  }, [])

  const first = `rotateZ(${roll}deg) rotateX(${tilt}deg) rotateY(${turn}deg)`
  const unit = (size: number) => `${(size / body.width) * 100}cqw`

  return (
    <div
      ref={root}
      role="group"
      aria-label={interactive ? `${label}. Use the left and right arrow keys to turn it.` : label}
      tabIndex={interactive ? 0 : undefined}
      className={cn(
        "relative isolate aspect-[719/1500] w-56 rounded-[18%/9%] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background",
        interactive && "cursor-grab touch-pan-y select-none data-turning:cursor-grabbing",
        className
      )}
      style={{ ...style, containerType: "inline-size" }}
      {...props}
    >
      <div className="absolute inset-0" style={{ perspective: unit(far) }}>
        <div ref={shade} aria-hidden className="absolute inset-[4%] rounded-[18cqw] bg-black/35 blur-[7cqw] dark:bg-black/70" style={{ transform: first }} />
        <div
          ref={screen}
          className="absolute overflow-hidden bg-background [backface-visibility:hidden]"
          style={{ inset: unit(body.edge - 0.35), borderRadius: unit(body.radius - body.edge + 0.35), transform: `${first} translateZ(${unit(body.depth / 2)})` }}
        >
          <div
            className="absolute top-0 left-0 size-full overflow-hidden [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover"
            style={screenWidth ? { width: screenWidth, height: (screenWidth * 145.4) / 67.3, transformOrigin: "0 0", transform: `scale(tan(atan2(${unit(67.3)}, ${screenWidth}px)))` } : undefined}
          >
            {children}
          </div>
          {time && <StatusBar time={time} unit={unit} />}
        </div>
      </div>
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute" style={{ width: `${room[0] * 100}%`, height: `${room[1] * 100}%`, left: `${(1 - room[0]) * 50}%`, top: `${(1 - room[1]) * 50}%` }} />
    </div>
  )
}

function StatusBar({ time, unit }: { time: string; unit: (size: number) => string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 flex items-center justify-between font-semibold tabular-nums" style={{ top: unit(2.65), height: unit(6), paddingInline: unit(6.6), fontSize: unit(2.85) }}>
      <span style={{ width: unit(14), textAlign: "center" }}>{time}</span>
      <svg viewBox="0 0 78 14" fill="currentColor" style={{ width: unit(13) }}>
        {[4, 6.5, 9, 12].map((height, i) => <rect key={i} x={i * 5} y={13 - height} width="3.4" height={height} rx="1" />)}
        <path d="M33 3.2c2.9 0 5.5 1.1 7.5 3l1.4-1.5A13 13 0 0 0 33 1.1a13 13 0 0 0-8.9 3.6l1.4 1.5a11 11 0 0 1 7.5-3Zm0 4c1.8 0 3.4.7 4.6 1.8L39 7.5a8.7 8.7 0 0 0-12 0L28.4 9A6.7 6.7 0 0 1 33 7.2Zm0 3.7c-.9 0-1.7.3-2.3.9l2.3 2.2 2.3-2.2c-.6-.6-1.4-.9-2.3-.9Z" />
        <rect x="50.5" y="1.5" width="23" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4" />
        <rect x="52" y="3" width="17" height="8" rx="2.2" />
        <path d="M75 5v4c.9-.3 1.5-1.1 1.5-2S75.9 5.3 75 5Z" opacity=".5" />
      </svg>
    </div>
  )
}
