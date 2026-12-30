import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float drop = -.05 - p.y;
  float line = 0., fade = 0.;
  if (drop > 0.) {
    float z = .5 / drop; vec2 g = vec2((p.x + (uPointer.x - .5) * uHover * .3) * z, z + uTime * .5);
    vec2 w = vec2(.012 * z, .018 * z * z) + .008;
    vec2 d = abs(fract(g * 1.5 - .5) - .5);
    vec2 l = smoothstep(w * 2.2, w * .4, d);
    line = max(l.x, l.y); fade = exp(-z * .22);
  }
  float sky = exp(-abs(p.y + .05) * (p.y > -.05 ? 4.5 : 9.));
  return glow(ramp(uv.x), line * fade * 1.6 + sky * .5 * exp(-p.x * p.x * .4) + exp(-abs(p.y + .05) * 120.) * .7);
}`

/** Neon floor tiles in perspective, sliding toward the viewer under a dark sky. */
export function GridFloor({ colors = ["#ec4899", "#a855f7", "#818cf8"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
