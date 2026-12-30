import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
float cloth(vec2 q) {
  q += .35 * vec2(sin(q.y * 1.1 + uTime * .16), cos(q.x * .9 - uTime * .12));
  q.x += .5 * sin(q.y * .8 - uTime * .1);
  return sin(q.x * 2.1 + .6 * sin(q.y * 1.3 + uTime * .14)) + .42 * sin(q.x * 4.3 - q.y * 1.1 - uTime * .11) + .13 * sin(q.x * 9. + q.y * 2.3 + uTime * .17);
}
vec4 draw(vec2 uv, vec2 p) {
  vec2 q = turn(.55) * p * .8; q.x += (uPointer.x - .5) * uHover * .3;
  float h = cloth(q), e = .012;
  vec2 lean = vec2(cloth(q + vec2(e, 0)) - h, cloth(q + vec2(0, e)) - h) / e;
  vec3 n = normalize(vec3(-lean * .42, 1.));
  float lit = clamp(dot(n, normalize(vec3(-.62, .35, .7))), 0., 1.);
  float sheen = pow(clamp(dot(n, normalize(vec3(-.35, .2, .92))), 0., 1.), 24.);
  float deep = smoothstep(-1.5, 1.4, h);
  if (uDark > .5) return solid(ramp(lit * .72 + .05) * (.12 + lit * .95) * (.45 + deep * .6) + uC * sheen * .28);
  return solid(mix(ramp(.42 + lit * .5), vec3(1), .3 + lit * .42) - (1. - deep) * .05 + sheen * .12);
}`

/** Broad folds of color that slide over each other like cloth. */
export function SilkFolds({ colors = ["#312e81", "#6366f1", "#e0e7ff"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
