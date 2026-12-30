import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  p -= (uPointer - .5) * uHover * .12;
  float r = length(p), a = atan(p.y, p.x);
  float flare = .75 + .25 * sin(a - uTime * .4) + .25 * fbm(vec2(cos(a), sin(a)) * 2. + uTime * .15);
  float out_ = r - .56;
  float light = smoothstep(-.015, .015, out_) * (exp(-max(out_, 0.) * 3.6) * 1.6 * flare + exp(-max(out_, 0.) * 40.) * 1.5);
  float inner = smoothstep(0., -.12, out_) * 0. + smoothstep(-.05, 0., out_) * smoothstep(.01, 0., out_) * .5;
  return glow(ramp(.5 + .5 * sin(a - uTime * .4 + 1.)), light + inner);
}`

/** A dark disc in front of a slow, breathing ring of light. */
export function Corona({ colors = ["#4338ca", "#818cf8", "#fbcfe8"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
