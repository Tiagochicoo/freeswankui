import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
// Soft pools of color far behind the glass.
vec3 scene(vec2 q) {
  q += .3 * vec2(sin(q.y * 1.7 + uTime * .16), cos(q.x * 1.4 - uTime * .13));
  float t = .5 + .5 * sin(q.x * 1.25 + q.y * .7 + uTime * .12), light = .5 + .5 * sin(q.y * 1.6 - q.x * .8 - uTime * .17);
  vec3 color = ramp(t);
  return uDark > .5 ? color * (.06 + 1.05 * light * light) : mix(vec3(1), color, .16 + .74 * light);
}
vec4 draw(vec2 uv, vec2 p) {
  float x = p.x * 6.5, f = fract(x) - .5, px = 13. / min(uSize.x, uSize.y);
  // A round rib bends the view more the closer it gets to its edge.
  float bend = f * (1. + 5. * f * f);
  vec2 q = vec2((floor(x) + .5) / 6.5 - bend * .62, p.y); q.x += (uPointer.x - .5) * uHover * .3;
  vec3 color = scene(q);
  float seam = smoothstep(.5, .5 - px * 1.5, abs(f)), shine = exp(-pow((f + .3) * 15., 2.)) * .16 + exp(-pow((f - .42) * 22., 2.)) * .1;
  color *= mix(uDark > .5 ? .55 : .9, 1., seam) * (1. - .22 * smoothstep(.1, .5, f));
  return solid(color + shine * (uDark > .5 ? color + .1 : vec3(1)));
}`

/** Color moving behind panes of ribbed glass. */
export function FlutedLight({ colors = ["#fb923c", "#f43f5e", "#6366f1"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} maxPixels={1_600_000} colors={colors} {...props} />
}
