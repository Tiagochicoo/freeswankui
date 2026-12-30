import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float r = length(p), a = atan(p.y, p.x);
  float spin = uTime * .35 + (uPointer.x - .5) * uHover * 5.;
  float arms = .5 + .5 * sin(a * 4. + log(r + .08) * 5.5 - spin * 2.);
  float body = smoothstep(.92, .25, r);
  return glow(ramp(pow(arms, 1.6) * .8 + exp(-r * 6.) * .5), body * (pow(arms, 2.4) * 1.9 + .3) + exp(-r * 9.) * 1.5);
}`

/** A small galaxy of soft arms. Move across it to turn it faster. */
export function Pinwheel({ colors = ["#312e81", "#6366f1", "#e0e7ff"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
