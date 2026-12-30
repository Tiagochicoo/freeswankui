import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float r = length(p - vec2(0, -1.15));
  float wave = r * 3.2 - uTime * .35, band = fract(wave);
  float light = smoothstep(0., .75, band) * smoothstep(1., .93, band);
  return glow(ramp(fract(floor(wave) * .27)), pow(light, 2.2) * 1.9 * smoothstep(2.5, .6, r));
}`

/** Thick, soft hoops of color rolling out from the floor. */
export function ColorHoops({ colors = ["#f43f5e", "#a855f7", "#3b82f6"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
