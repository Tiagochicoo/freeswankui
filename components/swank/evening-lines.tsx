import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float y = p.y + .26 * cos(p.x * 1.25 + uTime * .16) + .06 * sin(p.x * 2.9 - uTime * .25) + (uPointer.y - .5) * uHover * .2;
  float d = abs(fract(y * 2.1 + .5) - .5) / 2.1, row = floor(y * 2.1 + .5), wide = uSize.x / min(uSize.x, uSize.y);
  float sweep = exp(-pow((p.x - sin(uTime * .22 + row * .45) * wide * .75) * 1.1, 2.));
  float line = exp(-d * 120.) * 1.8 + exp(-d * 17.) * .42;
  return glow(ramp(.12 + sweep * .88), line * (.2 + sweep * 1.05) * (uDark > .5 ? 1.1 : .85));
}`

/** Stacked waves of light with a warm glow passing through. */
export function EveningLines({ colors = ["#4f46e5", "#d946ef", "#fdba74"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
