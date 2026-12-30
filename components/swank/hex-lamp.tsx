import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec2 wide = uSize / min(uSize.x, uSize.y);
  vec2 light = mix(vec2(sin(uTime * .3) * .7, cos(uTime * .23) * .5) * wide, (uPointer * 2. - 1.) * wide, uHover);
  vec2 q = p * 3.8, s = vec2(1, 1.7320508);
  vec2 a = mod(q, s) - s * .5, b = mod(q - s * .5, s) - s * .5;
  vec2 h = dot(a, a) < dot(b, b) ? a : b; vec2 id = (q - h) / 3.8;
  vec2 v = abs(h); float edge = .5 - max(v.x, dot(v, s * .5));
  float px = 7.6 / min(uSize.x, uSize.y), far = length(p - light), cell = length(id - light);
  // Light leaks through the gaps, and each tile catches it on the bevel that faces the lamp.
  float gap = smoothstep(.022 + px, .022, edge), bevel = smoothstep(.09, .03, edge) * (1. - gap);
  float face = .5 + .5 * dot(normalize(h + 1e-4), normalize(light - id + 1e-4));
  float near = exp(-far * far * 1.5);
  float beat = .5 + .5 * sin(uTime * .5 + hash(floor(id * 34. + .5)) * 30.);
  float sum = gap * (.12 + near * 2.6) + bevel * pow(1. - face, 2.) * exp(-cell * 1.5) * .8 + exp(-cell * 2.4) * (.16 + .16 * beat) + pow(beat, 12.) * .07;
  return glow(ramp(near * .9), sum);
}`

/** Dark hexagon tiles with a lamp behind them that goes where the mouse goes. */
export function HexLamp({ colors = ["#6366f1", "#818cf8", "#e0e7ff"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} maxPixels={1_600_000} colors={colors} {...props} />
}
