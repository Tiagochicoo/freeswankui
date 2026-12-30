import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec3 sum = vec3(0); float total = 0.;
  for (float i = 0.; i < 6.; i++) {
    vec2 at = vec2(sin(uTime * .19 + i * 2.1) * 1.3, cos(uTime * .23 + i * 1.3) * .8);
    if (i < 1.) at = mix(at, (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y), uHover);
    float w = exp(-dot(p - at, p - at) * 1.6);
    sum += ramp(mod(i * .4, 1.2)) * w; total += w;
  }
  return glow(sum / max(total, .001), total * (uDark > .5 ? .75 : .6)) * smoothstep(0., .15, total);
}`

/** Out of focus pools of color that wander and mix. */
export function SoftSpectrum({ colors = ["#f97316", "#ec4899", "#6366f1"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
