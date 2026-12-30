import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float size = 30.; vec2 g = turn(.785) * p * size, id = (turn(-.785) * (floor(g) + .5)) / size;
  float n = fbm(id * 1.05 + vec2(uTime * .06, -uTime * .04) + .4 * fbm(id * 1.6 - uTime * .03));
  n = smoothstep(.34, .78, n) + exp(-length(id - (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y)) * 3.) * uHover * .5;
  float soft = size * 1.6 / min(uSize.x, uSize.y), d = length(fract(g) - .5) - .64 * sqrt(clamp(n, 0., 1.));
  float a = smoothstep(soft, -soft, d) * smoothstep(.004, .03, n);
  // The first color is the ink on white. On dark the print is reversed.
  vec3 color = uDark > .5 ? 1. - ramp(1. - n) * .9 : ramp(1. - n);
  return vec4(color * a, a);
}`

/** A print screen whose dots grow and shrink as clouds pass. */
export function HalftoneDrift({ colors = ["#18181b", "#52525b", "#a1a1aa"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} maxPixels={2_000_000} colors={colors} {...props} />
}
