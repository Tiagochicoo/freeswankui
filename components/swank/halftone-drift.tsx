import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float size = 26.; vec2 g = turn(.785) * p * size, id = (turn(-.785) * (floor(g) + .5)) / size;
  float n = fbm(id * 1.3 + vec2(uTime * .08, -uTime * .05));
  n = smoothstep(.3, .72, n) + exp(-length(id - (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y)) * 3.) * uHover * .5;
  float d = length(fract(g) - .5) - .62 * sqrt(clamp(n, 0., 1.));
  float a = smoothstep(.06, -.06, d) * step(.01, n);
  vec3 color = uDark > .5 ? 1. - ramp(1. - n) * .9 : ramp(1. - n);
  return vec4(color * a, a);
}`

/** A print screen whose dots grow and shrink as clouds pass. */
export function HalftoneDrift({ colors = ["#18181b", "#52525b", "#a1a1aa"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
