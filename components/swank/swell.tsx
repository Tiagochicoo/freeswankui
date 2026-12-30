import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float line = .28 * sin(p.x * 1.3 + uTime * .5) + .12 * sin(p.x * 2.7 - uTime * .7) + (uPointer.y - .5) * uHover * .4 * exp(-pow(p.x - (uPointer.x * 2. - 1.) * uSize.x / min(uSize.x, uSize.y), 2.) * 2.);
  float d = p.y - line;
  float light = exp(-abs(d) * 55.) * 2.4 + (d > 0. ? exp(-d * 7.) * .7 : exp(d * 1.7) * .85);
  return glow(ramp(exp(-abs(d) * 9.)), light);
}`

/** A single bright crest that rises and sinks from one side to the other. */
export function Swell({ colors = ["#6366f1", "#93c5fd", "#eff6ff"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
