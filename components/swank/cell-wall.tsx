import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec2 seed(vec2 id) { return .5 + .36 * sin(uTime * .22 + 6.28 * hash2(id)); }
vec4 draw(vec2 uv, vec2 p) {
  vec2 q = p * 2.2, i = floor(q), f = fract(q), id = vec2(0), near = vec2(0); float best = 9.;
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) {
    vec2 g = vec2(x, y), d = g + seed(i + g) - f;
    if (dot(d, d) < best) { best = dot(d, d); near = d; id = i + g; }
  }
  // Measuring from the winning cell, so its neighbors on every side are in reach.
  vec2 home = id - i; float edge = 9.; vec2 side = vec2(0, 1);
  for (int y = -2; y < 3; y++) for (int x = -2; x < 3; x++) {
    vec2 g = home + vec2(x, y), d = g + seed(i + g) - f, way = d - near;
    if (dot(way, way) > .0001) { way = normalize(way); float e = dot(.5 * (d + near), way); if (e < edge) { edge = e; side = way; } }
  }
  float px = 4.4 / min(uSize.x, uSize.y), gap = smoothstep(.018 + px, .018, edge);
  float touch = uHover * exp(-length((id + seed(id)) / 2.2 - (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y)) * 2.2);
  float sweep = pow(.5 + .5 * sin(id.x * .75 + id.y * .5 - uTime * .45), 3.) + touch * .8;
  float bevel = smoothstep(.13, .02, edge) * (.5 + .5 * dot(side, vec2(-.6, .8))) * (1. - gap);
  return glow(ramp(sweep * .85 + bevel * .2), gap * (.4 + sweep * 1.6) + bevel * (.16 + sweep * .5) + sweep * .4 + hash(id) * .06);
}`

/** Irregular panels with bright seams and a light passing behind. */
export function CellWall({ colors = ["#7c3aed", "#a78bfa", "#f0abfc"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} maxPixels={1_200_000} colors={colors} {...props} />
}
