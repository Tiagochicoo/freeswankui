import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec2 from = vec2((uPointer.x - .5) * uHover * .8, -1.5);
  vec2 d = p - from; float a = atan(d.x, d.y), r = length(d);
  float rays = 0.;
  rays += pow(noise(vec2(a * 7. + uTime * .22, 1.)), 1.5);
  rays += pow(noise(vec2(a * 15. - uTime * .3, 7.)), 2.) * .8;
  return glow(ramp(rays * .8), rays * exp(-r * .75) * 3.4 * smoothstep(1.4, .3, abs(a)));
}`

/** Wide, soft rays that fan out from an edge. */
export function LightShafts({ colors = ["#7c3aed", "#a78bfa", "#e0e7ff"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
