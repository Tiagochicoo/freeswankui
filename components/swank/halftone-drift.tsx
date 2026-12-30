import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const clouds = /* glsl */ `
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

const spiral = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float size = 30.; vec2 g = turn(.35) * p * size, id = turn(-.35) * (floor(g) + .5) / size;
  id -= (uPointer * 2. - 1.) * uHover * .12;
  float r = length(id), a = atan(id.y, id.x);
  float arm = .5 + .5 * sin(a * 3. - log(r + .12) * 4.2 - uTime * .4);
  float n = pow(arm, 1.7) * smoothstep(.04, .4, r) * smoothstep(2., .5, r);
  float soft = size * 1.6 / min(uSize.x, uSize.y), d = length(fract(g) - .5) - .6 * sqrt(n);
  float alpha = smoothstep(soft, -soft, d) * smoothstep(.004, .03, n);
  return vec4(ramp(r * .62 + (1. - arm) * .2) * alpha, alpha);
}`

const patterns: Record<"clouds" | "spiral", { fragment: string; colors: [string, string, string] }> = {
  clouds: { fragment: clouds, colors: ["#18181b", "#52525b", "#a1a1aa"] },
  spiral: { fragment: spiral, colors: ["#fb7185", "#c084fc", "#6366f1"] },
}

/** A print screen whose dots grow and shrink as clouds pass, or as the arms of a spiral turn. */
export function HalftoneDrift({ pattern = "clouds", colors = patterns[pattern].colors, ...props }: BackdropProps & { pattern?: keyof typeof patterns }) {
  return <ShaderCanvas key={pattern} fragment={patterns[pattern].fragment} maxPixels={2_000_000} colors={colors} {...props} />
}
