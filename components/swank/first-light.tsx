import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float d = length(p - vec2(0, -2.75)) - 2.4;
  float sun = sin(uTime * .19) * .5 + (uPointer.x - .5) * uHover;
  float top = sqrt(max(5.76 - sun * sun, 0.)) - 2.75;
  float near = exp(-pow((p.x - sun) * 1.25, 2.)), far = length(p - vec2(sun, top));
  float edge = exp(-abs(d) * 110.) * (.3 + near * 2.2);
  float air = smoothstep(-.004, .004, d) * (exp(-max(d, 0.) * 6.) * (.16 + near * .8) + exp(-far * 3.) * .8 + .02 / (far * far + .012) * .3);
  float ground = smoothstep(.004, -.004, d) * exp(min(d, 0.) * 13.) * .28 * near;
  return glow(ramp(exp(-far * 2.4) * 1.05 + near * .12), (edge + air + ground) * (1. + .12 * sin(uTime * .8)) * (uDark > .5 ? 1. : .7));
}`

/** Dawn from orbit: a thin bright arc with the glow building up behind it. */
export function FirstLight({ colors = ["#4f46e5", "#c084fc", "#fed7aa"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
