import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float sum = 0., tint = 0.;
  for (float i = 0.; i < 30.; i++) {
    float k = i < 15. ? 0. : 1., j = mod(i, 15.) / 15.;
    float y = sin(p.x * (1. + k * .3) + uTime * (.35 - k * .15) + k * 2.4) * .45
      + sin(p.x * 2. - uTime * .3 + j * 1.6 + k) * .32 * (j - .5) * 2.
      + (j - .5) * .25;
    float d = abs(p.y - y);
    float l = exp(-d * 190.) * .8 + exp(-d * 24.) * .07;
    sum += l; tint += l * (k * .5 + j * .5);
  }
  float touch = 1. + uHover * 1.5 * exp(-length(p - (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y)) * 3.);
  return glow(ramp(tint / max(sum, .001)), sum * touch * smoothstep(0., .12, uv.x) * smoothstep(1., .88, uv.x));
}`

/** Two ribbons of fine threads that cross and twist. */
export function ThreadRibbons({ colors = ["#3b82f6", "#a855f7", "#f9a8d4"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
