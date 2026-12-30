import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float y = p.y + .28 * cos(p.x * 1.7 + uTime * .3) + .05 * sin(p.x * 4. - uTime * .6);
  float d = abs(fract(y * 1.9 + .5) - .5) / 1.9;
  float sweep = exp(-pow(p.x - sin(uTime * .5) * 1.4, 2.) * 1.4);
  return glow(ramp(.15 + sweep * .85), (exp(-d * 85.) * 1.5 + exp(-d * 14.) * .4) * (.35 + sweep));
}`

/** Stacked waves of light with a warm glow passing through. */
export function EveningLines({ colors = ["#4338ca", "#d946ef", "#fdba74"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
