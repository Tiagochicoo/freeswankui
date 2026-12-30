import * as React from "react"

import { ShaderCanvas } from "@/components/swank/shader-canvas"
import { useStill } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

const kinds = { icosahedron: 0, cube: 1, octahedron: 2, torus: 3 }

const fragment = /* glsl */ `
uniform vec3 uInk, uTurnX, uTurnY, uTurnZ;
uniform float uKind, uCore;
mat3 whole, inner;
float rod(vec3 p, vec3 a, vec3 b) { vec3 q = p - a, s = b - a; return length(q - s * clamp(dot(q, s) / dot(s, s), 0., 1.)); }
// Mirrors every corner of a solid onto one, so a single rod and one ball draw the whole frame. x is the frame, y the flat sides.
vec2 frame(vec3 p) {
  p = abs(p);
  if (uKind < .5) {
    const vec3 m = vec3(-.5, -.809017, .309017);
    for (int i = 0; i < 3; i++) { p.xy = abs(p.xy); p -= 2. * min(0., dot(p, m)) * m; }
    p.xy = abs(p.xy);
    // One corner of the mirrored piece is a corner of the solid, one is the middle of an edge, one the middle of a side.
    const vec3 v = vec3(.5257311, 0., .8506508), e = vec3(0., 0., .8506508);
    return vec2(min(rod(p, v, e) - .026, length(p - v) - .058), dot(p, vec3(0., .3568221, .9341724)) - .7946545);
  }
  if (uKind < 1.5) {
    const float c = .5773503; float top = max(p.x, max(p.y, p.z)), low = min(p.x, min(p.y, p.z)), mid = p.x + p.y + p.z - top - low;
    vec3 q = vec3(top, mid, low);
    return vec2(min(rod(q, vec3(c), vec3(c, c, 0.)) - .026, length(q - c) - .058), top - c);
  }
  float top = max(p.x, max(p.y, p.z)), low = min(p.x, min(p.y, p.z)), mid = p.x + p.y + p.z - top - low;
  vec3 q = vec3(top, mid, low);
  return vec2(min(rod(q, vec3(1, 0, 0), vec3(0, 1, 0)) - .026, length(q - vec3(1, 0, 0)) - .058), (top + mid + low - 1.) * .5773503);
}
// A tube woven from hoops around it and rings along it.
float weave(vec3 p) {
  float r = length(p.xy) - .69, a = atan(p.y, p.x), b = atan(p.z, r), t = length(vec2(r, p.z)) - .29;
  float hoop = (fract(a * 28. / (2. * PI)) - .5) / 28. * 2. * PI * length(p.xy), ring = (fract(b * 10. / (2. * PI)) - .5) / 10. * 2. * PI * .29;
  return min(length(vec2(t, hoop)), length(vec2(t, ring))) - .013;
}
float which;
float scene(vec3 p) {
  vec3 q = whole * p; float d, core = 9.;
  if (uKind > 2.5) { d = weave(q) * .8; core = length(vec2(length(q.xy) - .69, q.z)) - .1; }
  else { d = frame(q).x; core = frame(inner * p / .46).y * .46; }
  if (uCore < .5) core = 9.;
  which = core < d ? 1. : 0.;
  return min(d, core);
}
vec3 room(vec3 d) {
  float up = d.y * .5 + .5, l = .13 + .32 * up * up;
  l += 1.7 * smoothstep(.55, .75, dot(d, normalize(vec3(-.55, .7, .5))));
  l += .9 * smoothstep(.8, .92, dot(d, normalize(vec3(.9, .1, .35))));
  l += .45 * smoothstep(.8, .95, dot(d, normalize(vec3(-.2, -.8, .5))));
  return l * mix(vec3(1.03, 1., .97), vec3(.95, .98, 1.05), up);
}
vec4 shot(vec2 p) {
  p *= 1.18;
  if (dot(p, p) > 1.35) return vec4(0);
  whole = mat3(uTurnX, uTurnY, uTurnZ);
  mat3 spin = mat3(cos(uTime * .5), 0., sin(uTime * .5), 0., 1., 0., -sin(uTime * .5), 0., cos(uTime * .5));
  inner = spin * whole;
  vec3 o = vec3(p * .8, 3.2), d = normalize(vec3(p * .068, -1.));
  float t = 1.9, near = 9., at = 0., px = 2.3 / min(uSize.x, uSize.y);
  for (int i = 0; i < 90; i++) {
    float h = scene(o + d * t);
    if (h < near) { near = h; at = t; }
    if (h < .0006 || t > 4.4) break;
    t += h * .92;
  }
  float cover = 1. - smoothstep(0., px, near);
  vec3 q = o + d * at; scene(q); float id = which;
  // The core lights the inside of the frame.
  float halo = uCore * exp(-dot(p, p) * 3.4) * (uKind > 2.5 ? 0. : .34);
  vec4 air = glow(mix(uB, uA, smoothstep(-.7, .7, p.y)), halo);
  if (cover <= 0.) return air;
  vec2 e = vec2(.0025, -.0025);
  vec3 n = normalize(e.xyy * scene(q + e.xyy) + e.yyx * scene(q + e.yyx) + e.yxy * scene(q + e.yxy) + e.xxx * scene(q + e.xxx));
  vec3 r = reflect(d, n); float face = max(dot(n, -d), 0.), rim = pow(1. - face, 3.);
  vec3 color;
  if (id > .5) {
    // Cut glass: every side picks its own mix of the three colors, and shows the far sides through it.
    vec3 sun = normalize(vec3(-.4, .8, .55)), lean = normalize(vec3(.6, .8, -.3));
    float mixer = .5 + .36 * dot(inner * n, lean) + .24 * q.y;
    color = ramp(mixer) * (.42 + .62 * smoothstep(-.8, .9, dot(n, sun)));
    if (uKind < 2.5) {
      vec3 deep = inner * refract(d, n, .7), w = inner * q / .46;
      float far = .02;
      for (int i = 0; i < 14; i++) { float h = -frame(w + deep * far).y; if (h < .002) break; far += max(h, .01); }
      vec3 b = w + deep * far; vec2 s = vec2(.01, 0.); float c = frame(b).y;
      vec3 m = normalize(vec3(frame(b + s.xyy).y, frame(b + s.yxy).y, frame(b + s.yyx).y) - c);
      float gleam = .5 + .5 * dot(m, normalize(vec3(.3, -.5, .8)));
      color = mix(color, ramp(.5 + .55 * dot(m, lean)) * (.45 + .95 * gleam * gleam), .5);
      // Light gathers along the cuts, brighter in front than through the glass.
      color += .3 * smoothstep(.035, 0., frame(w).x + .012) + .12 * smoothstep(.05, 0., frame(b).x + .012);
    }
    color += room(r) * (.12 + .55 * rim);
    color = clamp(color, 0., 1.);
  } else {
    // Metal in the text color, tinted by the core on the sides that face it.
    vec3 base = uInk * uInk; float back = smoothstep(.75, -.75, q.z);
    color = (base * .92 + .05) * (room(r) * 1.05 + room(n) * .4) + room(r) * rim * .3;
    float lit = max(dot(n, -normalize(q)), 0.) / (.5 + 2. * dot(q, q));
    color += ramp(.5 + q.y * .6) * lit * 1.5 * uCore;
    color = pow(clamp(color / (1. + color * .55), 0., 1.), vec3(.5));
    // The far side sinks into the page.
    cover *= 1. - back * .5;
  }
  return vec4(color, 1.) * cover + air * (1. - cover);
}
vec4 draw(vec2 uv, vec2 p) {
  // Plain screens get four samples a pixel, since thin rods look jagged there. Sharp screens do not need them.
  if (uSize.x * uSize.y > 260000.) return shot(p);
  vec4 sum = vec4(0); vec2 s = vec2(.25, .75) / min(uSize.x, uSize.y);
  sum += shot(p + vec2(s.x, s.y)); sum += shot(p + vec2(-s.y, s.x)); sum += shot(p - vec2(s.x, s.y)); sum += shot(p + vec2(s.y, -s.x));
  return sum * .25;
}`

type Turn = [number[], number[], number[]]
/** Turns the columns about the screen's own axes, so a drag always follows the hand. */
function turned(turn: Turn, x: number, y: number): Turn {
  const [cx, sx, cy, sy] = [Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y)]
  const [a, b, c] = turn
  const step = [[cy, sx * sy, -cx * sy], [0, cx, sx], [sy, -sx * cy, cx * cy]]
  // Kept square, or rounding would bend the shape after a while.
  const rows = [0, 1, 2].map((i) => [0, 1, 2].map((j) => a[i] * step[0][j] + b[i] * step[1][j] + c[i] * step[2][j]))
  const unit = (v: number[]) => v.map((part) => part / Math.hypot(...v))
  const dot = (v: number[], w: number[]) => v[0] * w[0] + v[1] * w[1] + v[2] * w[2]
  const p = unit(rows[0])
  const q = unit(rows[1].map((part, i) => part - p[i] * dot(rows[1], p)))
  const r = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]
  return [[p[0], q[0], r[0]], [p[1], q[1], r[1]], [p[2], q[2], r[2]]]
}

/** A polished wire frame around a piece of cut glass. Drag it, flick it or use the arrow keys to spin it. The frame takes the text color. */
export function WireShape({
  shape = "icosahedron",
  colors = ["#4f46e5", "#ec4899", "#fdba74"],
  core = true,
  speed = 1,
  label = `Turning ${shape}`,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { shape?: keyof typeof kinds; colors?: [string, string, string]; /** The glass inside. */ core?: boolean; speed?: number; label?: string }) {
  const box = React.useRef<HTMLDivElement>(null)
  const still = useStill()
  const [, redraw] = React.useReducer((n: number) => n + 1, 0)
  const [uniforms] = React.useState(() => {
    const [uTurnX, uTurnY, uTurnZ] = turned([[1, 0, 0], [0, 1, 0], [0, 0, 1]], 0.45, 0.5)
    return { uTurnX, uTurnY, uTurnZ, uKind: 0, uCore: 1 }
  })
  React.useEffect(() => {
    Object.assign(uniforms, { uKind: kinds[shape], uCore: core ? 1 : 0 })
    if (still) redraw()
  }, [uniforms, shape, core, still])

  React.useEffect(() => {
    const node = box.current!
    const rest = still ? [0, 0] : [0.16 * speed, 0.34 * speed]
    let [vx, vy] = rest
    let [frame, last, held, visible, x, y, moved] = [0, 0, false, false, 0, 0, 0]
    const spin = (byX: number, byY: number) => {
      const [uTurnX, uTurnY, uTurnZ] = turned([uniforms.uTurnX, uniforms.uTurnY, uniforms.uTurnZ], byX, byY)
      Object.assign(uniforms, { uTurnX, uTurnY, uTurnZ })
      if (still) redraw()
    }
    const run = (now: number) => {
      const delta = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      if (!held) {
        const ease = 1 - Math.exp(-delta * 1.4)
        vx += (rest[0] - vx) * ease
        vy += (rest[1] - vy) * ease
        spin(vx * delta, vy * delta)
      }
      frame = visible ? requestAnimationFrame(run) : 0
    }
    const down = (event: PointerEvent) => {
      if (event.button) return
      node.setPointerCapture(event.pointerId)
      ;[held, x, y, moved, vx, vy] = [true, event.clientX, event.clientY, event.timeStamp, 0, 0]
    }
    const move = (event: PointerEvent) => {
      if (!held) return
      const reach = Math.min(node.clientWidth, node.clientHeight) * 0.4
      const [dx, dy] = [(event.clientY - y) / reach, (event.clientX - x) / reach]
      const time = Math.max(1, event.timeStamp - moved) / 1000
      ;[x, y, moved] = [event.clientX, event.clientY, event.timeStamp]
      vx = vx * 0.5 + Math.max(-14, Math.min(14, dx / time)) * 0.5
      vy = vy * 0.5 + Math.max(-14, Math.min(14, dy / time)) * 0.5
      spin(dx, dy)
    }
    const up = (event: PointerEvent) => {
      if (held && event.timeStamp - moved > 90) [vx, vy] = [0, 0]
      held = false
    }
    const key = (event: KeyboardEvent) => {
      const way = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[event.key]
      if (!way) return
      event.preventDefault()
      if (still) return spin(way[0] * 0.25, way[1] * 0.25)
      vx = way[0] * 3.2
      vy = way[1] * 3.2
    }
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !still
      last = 0
      if (visible && !frame) frame = requestAnimationFrame(run)
    })
    views.observe(node)
    node.addEventListener("pointerdown", down)
    node.addEventListener("pointermove", move)
    node.addEventListener("pointerup", up)
    node.addEventListener("pointercancel", up)
    node.addEventListener("keydown", key)
    return () => {
      cancelAnimationFrame(frame)
      views.disconnect()
      node.removeEventListener("pointerdown", down)
      node.removeEventListener("pointermove", move)
      node.removeEventListener("pointerup", up)
      node.removeEventListener("pointercancel", up)
      node.removeEventListener("keydown", key)
    }
  }, [uniforms, still, speed])

  return (
    <div
      ref={box}
      role="group"
      aria-label={`${label}. Use the arrow keys to spin it.`}
      tabIndex={0}
      className={cn("relative size-56 cursor-grab touch-pan-y rounded-3xl outline-none select-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing", className)}
      {...props}
    >
      <ShaderCanvas fragment={fragment} uniforms={uniforms} colors={colors} speed={speed} maxPixels={700_000} />
    </div>
  )
}
