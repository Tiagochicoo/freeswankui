import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
float bayer(vec2 c) {
  float v = 0., s = 16.;
  for (int i = 0; i < 3; i++) { vec2 b = mod(c, 2.); v += (b.x * 2. + b.y * 3. - b.x * b.y * 4.) * s; s /= 4.; c = floor(c / 2.); }
  return v / 63.;
}
vec4 draw(vec2 uv, vec2 p) {
  float px = max(2., floor(min(uSize.x, uSize.y) / 170.)); vec2 c = floor(gl_FragCoord.xy / px);
  vec2 q = (c * px * 2. - uSize) / min(uSize.x, uSize.y);
  q += .35 * vec2(sin(q.y * 2.3 + uTime * .3), cos(q.x * 1.9 - uTime * .24));
  float v = .5 + .5 * sin(q.x * 2.6 + sin(q.y * 1.8 + uTime * .2) * 1.4);
  float level = floor(v * 3. + bayer(c)) / 3.;
  float a = level > .01 ? 1. : 0.;
  return vec4(ramp(level) * a, a);
}`

/** Rolling shapes drawn with an old school ordered dither. */
export function DitherDunes({ colors = ["#2563eb", "#60a5fa", "#dbeafe"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} maxPixels={1_600_000} colors={colors} {...props} />
}
