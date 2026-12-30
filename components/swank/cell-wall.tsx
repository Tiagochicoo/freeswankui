import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec2 q = p * 2.4, i = floor(q), f = fract(q), id = vec2(0), near = vec2(0); float best = 9.;
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) {
    vec2 g = vec2(x, y), o = .5 + .38 * sin(uTime * .35 + 6.28 * hash2(i + g)), d = g + o - f;
    if (dot(d, d) < best) { best = dot(d, d); near = d; id = i + g; }
  }
  float edge = 9.;
  for (int y = -2; y < 3; y++) for (int x = -2; x < 3; x++) {
    vec2 g = vec2(x, y), o = .5 + .38 * sin(uTime * .35 + 6.28 * hash2(i + g)), d = g + o - f;
    if (dot(d - near, d - near) > .0001) edge = min(edge, dot(.5 * (d + near), normalize(d - near)));
  }
  float sweep = pow(.5 + .5 * sin((id.x + id.y * .6) * .8 - uTime * .9), 3.);
  return glow(ramp(sweep), exp(-edge * 45.) * 1.1 + exp(-edge * 7.) * .12 + sweep * .55);
}`

/** Irregular panels with bright seams and a light passing behind. */
export function CellWall({ colors = ["#581c87", "#a855f7", "#f0abfc"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
