import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  p += .16 * vec2(sin(p.y * 2.1 + uTime * .17), cos(p.x * 1.7 - uTime * .13));
  vec3 sum = vec3(0); float total = 0.;
  for (float i = 0.; i < 6.; i++) {
    vec2 at = vec2(sin(uTime * .16 + i * 2.1) * uSize.x, cos(uTime * .19 + i * 1.3) * uSize.y) / min(uSize.x, uSize.y) * .8;
    if (i < 1.) at = mix(at, (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y), uHover);
    float w = exp(-dot(p - at, p - at) * 1.5);
    sum += ramp(fract(i * .4)) * w; total += w;
  }
  return glow(sum / max(total, .001), total * (uDark > .5 ? .62 : .42));
}`

/** Out of focus pools of color that wander and mix. */
export function SoftSpectrum({ colors = ["#fb923c", "#f472b6", "#818cf8"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
