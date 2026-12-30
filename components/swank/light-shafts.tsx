import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec2 d = p - vec2((uPointer.x - .5) * uHover * .8, -1.7); float a = atan(d.x, d.y), r = length(d);
  float wide = noise(vec2(a * 5. + uTime * .1, uTime * .05)), thin = noise(vec2(a * 17. - uTime * .13, 7. + uTime * .06));
  float rays = pow(wide, 1.6) * .75 + pow(thin, 2.4) * .55 + wide * thin * .5;
  float fall = exp(-max(r - .7, 0.) * 1.05) * smoothstep(1.25, .1, abs(a));
  return glow(ramp(rays * .55 + fall * .35), (rays * 1.9 + .25) * fall * (uDark > .5 ? 1. : .6));
}`

/** Wide, soft rays that fan out from an edge. */
export function LightShafts({ colors = ["#6d28d9", "#a78bfa", "#ddd6fe"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
