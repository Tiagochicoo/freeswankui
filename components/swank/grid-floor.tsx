import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float drop = -.05 - p.y, px = 2. / min(uSize.x, uSize.y), line = 0., haze = 0.;
  if (drop > 0.) {
    float z = .42 / drop; vec2 g = vec2((p.x + (uPointer.x - .5) * uHover * .3) * z, z + uTime * .35) * 1.5;
    // Lines keep about the same width on screen, and melt into haze where they would crowd together.
    vec2 w = vec2(length(vec2(z, p.x * z * z / .42)), z * z / .42) * 1.5 * px, d = abs(fract(g - .5) - .5);
    vec2 l = smoothstep(w * 1.6, w * .3, d) + exp(-d / (w * 4.)) * .22;
    l *= smoothstep(.2, .03, w);
    line = max(l.x, l.y); haze = exp(-z * .24);
  }
  float up = p.y + .05, sky = exp(-abs(up) * (up > 0. ? 3.4 : 8.)) * exp(-p.x * p.x * .3);
  float rim = exp(-abs(up) * 160.) * exp(-p.x * p.x * .55);
  return glow(ramp(.5 + p.x * .32), line * haze * 1.5 + sky * .62 + rim * 1.6);
}`

/** Neon floor tiles in perspective, sliding toward the viewer under a dark sky. */
export function GridFloor({ colors = ["#f472b6", "#a855f7", "#6366f1"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} maxPixels={1_600_000} colors={colors} {...props} />
}
