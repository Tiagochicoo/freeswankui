import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float n = 9., x = p.x * n * .5, f = fract(x) - .5;
  vec2 q = p; q.x += f * f * sign(f) * 1.6 + (uPointer.x - .5) * uHover * .3;
  float a = fbm(q * .9 + vec2(uTime * .12, uTime * .05)), b = fbm(q * 1.1 - vec2(uTime * .08, 4.));
  vec3 color = ramp(smoothstep(.25, .75, a));
  float light = smoothstep(.35, .7, b);
  float rib = .72 + .5 * f + pow(abs(f) * 2., 14.) * .4;
  return uDark > .5 ? solid(color * (.12 + light) * rib) : solid(mix(vec3(1), color, .15 + light * .7) * (.9 + .1 * rib));
}`

/** Color moving behind panes of ribbed glass. */
export function FlutedLight({ colors = ["#f97316", "#e11d48", "#4f46e5"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
