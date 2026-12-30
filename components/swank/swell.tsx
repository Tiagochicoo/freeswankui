import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float wide = uSize.x / min(uSize.x, uSize.y), x = p.x / wide * 1.8;
  float push = (uPointer.y - .5) * uHover * .4 * exp(-pow(p.x - (uPointer.x * 2. - 1.) * wide, 2.) * 2.);
  float line = -.12 + .26 * sin(x * 1.25 + uTime * .28) + .09 * sin(x * 2.6 - uTime * .37) + push, d = p.y - line;
  float under = exp(min(d, 0.) * 1.5) * step(d, 0.), body = .55 + .45 * sin(x * 1.1 - uTime * .2 + p.y * 1.5);
  float bright = .55 + .45 * exp(-pow((x - sin(uTime * .17)) * 1.1, 2.));
  float light = exp(-abs(d) * 95.) * 2.6 * bright + (d > 0. ? exp(-d * 5.5) * .55 : under * body * .85) * bright;
  return glow(ramp(exp(-abs(d) * 7.) * bright), light * (uDark > .5 ? 1. : .7));
}`

/** A single bright crest that rises and sinks from one side to the other. */
export function Swell({ colors = ["#4f46e5", "#60a5fa", "#e0f2fe"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
