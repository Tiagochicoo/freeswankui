import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec2 light = mix(vec2(sin(uTime * .4) * .9, cos(uTime * .31) * .4), (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y), uHover);
  vec2 q = p * 3.4, s = vec2(1, 1.7320508);
  vec2 a = mod(q, s) - s * .5, b = mod(q - s * .5, s) - s * .5;
  vec2 h = dot(a, a) < dot(b, b) ? a : b; vec2 id = (q - h) / 3.4;
  vec2 v = abs(h); float edge = .5 - max(v.x, dot(v, s * .5));
  float near = exp(-length(p - light) * 2.1), cell = exp(-length(id - light) * 3.2);
  float twinkle = .06 * smoothstep(.75, 1., sin(uTime * .8 + hash(floor(id * 34. + .5)) * 30.));
  return glow(ramp(near), exp(-edge * 50.) * (.12 + near * 1.6) + exp(-edge * 9.) * near * .3 + cell * .3 + twinkle);
}`

/** Dark hexagon tiles with a lamp behind them that goes where the mouse goes. */
export function HexLamp({ colors = ["#6366f1", "#818cf8", "#c7d2fe"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
