import * as React from "react"

import { ShaderCanvas } from "@/components/swank/shader-canvas"
import { cn } from "@/lib/utils"

const fragment = /* glsl */ `
uniform float uRings;
mat3 around(vec3 a, float t) {
  a = normalize(a); float c = cos(t), s = sin(t), k = 1. - c;
  return mat3(a.x*a.x*k+c, a.x*a.y*k+a.z*s, a.x*a.z*k-a.y*s, a.x*a.y*k-a.z*s, a.y*a.y*k+c, a.y*a.z*k+a.x*s, a.x*a.z*k+a.y*s, a.y*a.z*k-a.x*s, a.z*a.z*k+c);
}
mat3 pose[6];
// A band with a flat outside and rounded edges, with two pivots that hold the next one in.
float band(vec3 p, float r) {
  float d = length(p.xy);
  vec2 q = abs(vec2(d - r, p.z)) - vec2(.016, .046);
  float ring = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .014;
  vec3 k = vec3(abs(p.x) - r + .055, p.yz);
  float pin = max(length(k.yz) - .02, abs(k.x) - .05);
  return min(ring, pin);
}
float which;
float scene(vec3 p) {
  float d = length(p) - .15; which = 0.;
  for (int i = 0; i < 6; i++) {
    if (float(i) >= uRings) break;
    float e = band(pose[i] * p, .86 - float(i) * .125);
    if (e < d) { d = e; which = float(i) + 1.; }
  }
  return d;
}
vec3 room(vec3 d) {
  float up = d.y * .5 + .5;
  float l = .16 + .3 * up * up;
  l += 1.6 * smoothstep(.55, .75, dot(d, normalize(vec3(-.55, .7, .5))));
  l += .8 * smoothstep(.78, .9, dot(d, normalize(vec3(.9, .1, .35))));
  l += .5 * smoothstep(.8, .95, dot(d, normalize(vec3(-.2, -.8, .5))));
  l *= .75 + .25 * smoothstep(-.04, .04, d.y);
  return l * mix(vec3(1.03, 1., .96), vec3(.94, .98, 1.06), up);
}
vec4 draw(vec2 uv, vec2 p) {
  vec2 lean = (uPointer - .5) * uHover;
  mat3 whole = around(vec3(1, 0, 0), .35 - lean.y * .9) * around(vec3(0, 1, 0), -.3 + lean.x * .9);
  mat3 held = whole;
  for (int i = 0; i < 6; i++) {
    float n = float(i);
    // Every ring hangs in the one outside it, on an axis a quarter turn further.
    held = around(vec3(1, 0, 0), uTime * (.35 + n * .11) * (mod(n, 2.) < .5 ? 1. : -1.) + n * .9 + .6) * around(vec3(0, 0, 1), PI * .5) * held;
    pose[i] = held;
  }
  vec3 o = vec3(p * 1.02, 3.), d = normalize(vec3(p * .08, -1.));
  float t = 1.9, near = 9., at = 0.; float px = 2.1 / min(uSize.x, uSize.y);
  for (int i = 0; i < 80; i++) {
    float h = scene(o + d * t);
    if (h < near) { near = h; at = t; }
    if (h < .0015 || t > 4.2) break;
    t += h * .9;
  }
  float cover = 1. - smoothstep(0., px, near);
  if (cover <= 0.) return vec4(0);
  vec3 q = o + d * at; scene(q); float id = which;
  vec2 e = vec2(.002, -.002);
  vec3 n = normalize(e.xyy * scene(q + e.xyy) + e.yyx * scene(q + e.yyx) + e.yxy * scene(q + e.yxy) + e.xxx * scene(q + e.xxx));
  vec3 r = reflect(d, n);
  float fresnel = pow(1. - max(dot(n, -d), 0.), 4.);
  // Rings catch each other in their shade.
  float shade = 1.; float s = .06; vec3 sun = normalize(vec3(-.55, .7, .5));
  for (int i = 0; i < 18; i++) { float h = scene(q + n * .01 + sun * s); shade = min(shade, 10. * h / s); s += clamp(h, .03, .15); if (s > 1.7) break; }
  shade = .45 + .55 * clamp(shade, 0., 1.);
  vec3 tone = id < .5 ? uB : uA;
  vec3 color = tone * (room(r) * .95 + room(n) * .35) * shade + room(r) * fresnel * .3;
  color *= .82 + .18 * smoothstep(-.9, .9, q.z);
  color = pow(clamp(color / (1. + max(color - .8, 0.) * .5), 0., 1.), vec3(1. / 1.9));
  return vec4(color, 1.) * cover;
}`

/** Nested metal rings that turn inside each other like a gyroscope. They lean toward the pointer. */
export function GyroRings({
  rings = 5,
  size = 220,
  speed = 1,
  colors = ["#a9abb3", "#d9a441"],
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** From 1 to 6. */
  rings?: number
  size?: number
  speed?: number
  /** The metal of the rings and of the ball in the middle. */
  colors?: [string, string]
}) {
  return (
    <div aria-hidden className={cn("relative", className)} style={{ width: size, height: size, ...style }} {...props}>
      <span className="absolute inset-x-[18%] -bottom-[3%] h-[9%] rounded-[50%] bg-black/25 blur-md dark:bg-black/70" />
      <ShaderCanvas fragment={fragment} colors={[colors[0], colors[1], colors[1]]} speed={speed} uniforms={{ uRings: Math.max(1, Math.min(6, rings)) }} />
    </div>
  )
}
