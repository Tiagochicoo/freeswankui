import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float sum = 0., tint = 0., px = 2. / min(uSize.x, uSize.y), x = p.x / uSize.x * min(uSize.x, uSize.y) * 1.6;
  for (float i = 0.; i < 36.; i++) {
    float k = i < 18. ? 0. : 1., j = mod(i, 18.) / 17.;
    float y = sin(x * (1.1 + k * .35) + uTime * (.22 - k * .1) + k * 2.4) * .4
      + sin(x * 2.1 - uTime * .19 + j * 1.5 + k) * .32 * (j - .5) * 2.
      + (j - .5) * .22;
    float d = abs(p.y - y);
    float l = exp(-pow(d / px, 2.) * .7) * (.35 + .5 * abs(j - .5) * 2.) + exp(-d * 22.) * .05;
    sum += l; tint += l * (k * .5 + j * .5);
  }
  float touch = 1. + uHover * 1.5 * exp(-length(p - (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y)) * 3.);
  return glow(ramp(tint / max(sum, .001)), sum * touch * smoothstep(0., .3, uv.x) * smoothstep(1., .7, uv.x) * (uDark > .5 ? 1. : .8));
}`

/** Two ribbons of fine threads that cross and twist. */
export function ThreadRibbons({ colors = ["#3b82f6", "#a855f7", "#f9a8d4"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} maxPixels={1_600_000} colors={colors} {...props} />
}
