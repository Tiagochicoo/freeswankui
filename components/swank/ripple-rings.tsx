import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  p -= (uPointer * 2. - 1.) * uHover * .3;
  float r = length(p), reach = length(uSize) / min(uSize.x, uSize.y), sum = 0.;
  for (float i = 0.; i < 8.; i++) {
    float t = fract(uTime * .045 + i / 8.), d = r - pow(t, .8) * reach;
    // A crisp front with a soft wake behind it, thinner and dimmer the older it gets.
    sum += (exp(-abs(d) * mix(130., 260., t)) * 1.5 + exp(-max(-d, 0.) * 11.) * step(d, 0.) * .3) * pow(sin(t * PI), 1.3) * (1. - t * .5);
  }
  return glow(ramp(1. - r / reach * 1.2), sum * (uDark > .5 ? 1. : .8));
}`

/** Fine circles, like a stone dropped in still water, growing until they are gone. */
export function RippleRings({ colors = ["#6366f1", "#38bdf8", "#a5f3fc"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
