import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float r = length(p - vec2((uPointer.x - .5) * uHover * .5, -1.25));
  float wave = r * 2.3 - uTime * .16, band = fract(wave), soft = 4.6 / min(uSize.x, uSize.y);
  // Each hoop has a clean outer edge and melts away toward the middle.
  float light = pow(band, 2.6) * smoothstep(1., 1. - soft * 1.5, band);
  float fade = smoothstep(2.9, .9, r);
  return glow(ramp((r - .3) * .5 + (1. - band) * .18), (light * 1.7 + .05) * fade * (uDark > .5 ? 1. : .75));
}`

/** Thick, soft hoops of color rolling out from the floor. */
export function ColorHoops({ colors = ["#fb923c", "#ec4899", "#6366f1"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
