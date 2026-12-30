import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
float height(vec2 q) {
  for (float i = 1.; i < 6.; i++) q += vec2(sin(q.y * 1.4 * i * .6 + uTime * .18 + i), cos(q.x * 1.2 * i * .6 - uTime * .14)) * .7 / i;
  return sin(q.x * 1.6) * cos(q.y * 1.3);
}
vec4 draw(vec2 uv, vec2 p) {
  p = p * .85 + (uPointer - .5) * uHover * .25;
  float h = height(p), e = .012;
  vec3 n = normalize(vec3(h - height(p + vec2(e, 0)), h - height(p + vec2(0, e)), e * 4.));
  float sky = .5 + .5 * sin(n.y * 5. + n.x * 4. + h * 2.);
  float shine = pow(max(dot(n, normalize(vec3(.4, .7, .6))), 0.), 40.);
  vec3 color = ramp(pow(sky, 1.6)) + shine * .35;
  return solid(uDark > .5 ? color : mix(color, vec3(1), .3));
}`

/** Polished metal that swirls and bends the light. */
export function LiquidChrome({ colors = ["#27272a", "#a1a1aa", "#fafafa"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
