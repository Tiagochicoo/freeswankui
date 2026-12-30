import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec2 q = turn(.5) * p * .8;
  q.x += (uPointer.x - .5) * uHover * .3;
  for (float i = 1.; i < 5.; i++) q += vec2(sin(q.y * 1.5 + uTime * .22 + i * 1.7), cos(q.x * 1.3 - uTime * .17 + i)) * .55 / i;
  float fold = sin(q.x * 3. + q.y * 1.2);
  float light = pow(.5 + .5 * fold, 1.6);
  float edge = pow(1. - abs(fold), 6.) * .35;
  vec3 color = ramp(light * .85 + edge);
  return solid(uDark > .5 ? color * (.25 + light) : mix(ramp(.5 + light * .5), vec3(1), .25 + .5 * light + edge));
}`

/** Broad folds of color that slide over each other like cloth. */
export function SilkFolds({ colors = ["#1e1b4b", "#4f46e5", "#c7d2fe"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
