import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  p -= (uPointer * 2. - 1.) * uHover * .3;
  float r = length(p), sum = 0.;
  for (float i = 0.; i < 7.; i++) {
    float t = fract(uTime * .07 + i / 7.);
    sum += (exp(-abs(r - t * 1.7) * 130.) * 1.6 + exp(-abs(r - t * 1.7) * 16.) * .25) * sin(t * PI);
  }
  return glow(ramp(1. - r * .7), sum);
}`

/** Fine circles, like a stone dropped in still water, growing until they are gone. */
export function RippleRings({ colors = ["#0ea5e9", "#22d3ee", "#a5f3fc"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
