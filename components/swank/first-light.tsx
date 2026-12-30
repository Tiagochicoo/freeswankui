import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec2 c = vec2(0, -2.75);
  float d = length(p - c) - 2.4;
  float sun = sin(uTime * .15) * .5 + (uPointer.x - .5) * uHover;
  float near = exp(-pow((p.x - sun) * 1.5, 2.));
  float rim = exp(-abs(d) * 90.) * (.4 + near * 2.);
  float air = step(0., d) * (exp(-d * 5.) * (.25 + near * .9) + exp(-length(p - vec2(sun, -.36)) * 5.) * 1.4);
  float haze = step(d, 0.) * exp(d * 14.) * .35 * near;
  return glow(ramp(near * exp(-abs(d) * 4.)), rim + air + haze);
}`

/** Dawn from orbit: a thin bright arc with the glow building up behind it. */
export function FirstLight({ colors = ["#4f46e5", "#a78bfa", "#fde68a"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
