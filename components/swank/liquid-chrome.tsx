import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
float height(vec2 q) {
  for (float i = 1.; i < 5.; i++) q += vec2(sin(q.y * 1.1 * i + uTime * .12 + i * 1.3), cos(q.x * .95 * i - uTime * .09 + i)) * .5 / i;
  return sin(q.x * 1.7) * cos(q.y * 1.4);
}
// The studio the metal reflects: soft boxes of light with dark gaps between them.
float room(float y) {
  float box = .5 + .5 * sin(y * 7.5 + .6), strip = .5 + .5 * sin(y * 3.1 - .8);
  return .08 + box * .5 + box * strip * .28 + pow(box, 14.) * .3;
}
vec4 draw(vec2 uv, vec2 p) {
  p = turn(-.4) * p * .8 + (uPointer - .5) * uHover * .25;
  float h = height(p), e = .01;
  vec2 lean = vec2(height(p + vec2(e, 0)) - h, height(p + vec2(0, e)) - h) / e;
  vec3 n = normalize(vec3(-lean, 1.7));
  float y = n.y * 1.15 + n.x * .7 + h * .22 + p.y * .12;
  // Each color bends a little differently, which gives the edges their thin tint.
  vec3 color = vec3(ramp(room(y - .02)).r, ramp(room(y)).g, ramp(room(y + .025)).b);
  color *= .82 + .3 * n.z;
  return solid(uDark > .5 ? color : mix(color, vec3(1), .3));
}`

/** Polished metal that swirls and bends the light. */
export function LiquidChrome({ colors = ["#0c0c12", "#8b8ba3", "#ffffff"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} maxPixels={1_200_000} colors={colors} {...props} />
}
