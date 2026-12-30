import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  p -= (uPointer * 2. - 1.) * uHover * .25;
  float r = length(p), a = atan(p.y, p.x), sum = 0.;
  for (float i = 0.; i < 18.; i++) {
    float h = hash(vec2(i, 5.)), at = (i + hash(vec2(i, 3.))) / 18. * PI * 2. + uTime * (hash(vec2(i, 8.)) - .5) * .16;
    float off = abs(sin((a - at) * .5)) * r, ahead = step(0., cos(a - at));
    float beat = .55 + .45 * sin(uTime * (.5 + h) + i * 2.);
    // Each beam is thin near the core and spreads a little on its way out.
    sum += ahead * exp(-off * mix(90., 300., h) / (1. + r * 1.4)) * (.25 + .75 * h * h) * beat * exp(-r * mix(.5, 1.6, hash(vec2(i, 1.))));
  }
  float core = .05 / (r * r * 7. + .018) + exp(-r * 2.4) * .4;
  return glow(ramp(exp(-r * 1.5) + .06), (sum * 1.5 + core) * (uDark > .5 ? 1. : .7));
}`

/** Thin beams shooting out of a bright point. */
export function BeamCore({ colors = ["#4f46e5", "#a855f7", "#f5d0fe"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
