import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  p -= (uPointer - .5) * uHover * .12;
  float r = length(p), a = atan(p.y, p.x), d = r - .56;
  vec2 side = vec2(cos(a), sin(a));
  float flare = .55 + .45 * sin(a - uTime * .25), wisps = fbm(side * 3.2 + vec2(uTime * .06, r * .7));
  float rays = pow(noise(side * 11. + r * .4 + uTime * .05), 2.);
  float out_ = max(d, 0.);
  float air = exp(-out_ * (4.6 - flare * 1.8)) * (.35 + flare * .6 + wisps * .5) + exp(-out_ * 2.6) * rays * .55;
  float light = smoothstep(-.012, .012, d) * (air + exp(-out_ * 46.) * (.7 + flare * 1.4));
  return glow(ramp(.45 + .5 * sin(a - uTime * .25 + .7) - out_ * .35), light * (uDark > .5 ? 1.15 : .62));
}`

/** A dark disc in front of a slow, breathing ring of light. */
export function Corona({ colors = ["#4338ca", "#818cf8", "#f9a8d4"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
