import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  p = turn(-.25) * p; p.y *= 1.25;
  float r = length(p), a = atan(p.y, p.x), spin = uTime * .16 + (uPointer.x - .5) * uHover * 3.;
  float twist = a + log(r + .06) * 2.1 - spin;
  float dust = fbm(vec2(cos(twist), sin(twist)) * (1.6 + r * 2.4) + 4.);
  float arms = pow(.5 + .5 * cos(twist * 2. + dust * 1.7), 2.2), minor = pow(.5 + .5 * cos(twist * 4. + 1.3 + dust * 3.), 3.);
  float disc = exp(-r * 1.75) * smoothstep(1.7, .7, r);
  float light = disc * (arms * 2.1 + minor * .55 + .16) * (.45 + dust * 1.2) + exp(-r * 8.) * 1.5 + exp(-r * 3.) * .18;
  return glow(ramp(exp(-r * 2.6) + arms * .28 + dust * .1), light * (uDark > .5 ? 1.25 : .85));
}`

/** A small galaxy of soft arms. Move across it to turn it faster. */
export function Pinwheel({ colors = ["#4f46e5", "#818cf8", "#fde8d7"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
