import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  p -= (uPointer - .5) * uHover * .15;
  float r = length(p) / .68, ball = smoothstep(1., .97, r);
  float z = sqrt(max(1. - r * r, 0.)); vec2 q = p / (.5 + z * .9) * 2.4;
  float n = fbm(q + fbm(q * 1.6 + uTime * .16) * 1.8 + uTime * .06);
  float veins = pow(1. - abs(n * 2. - 1.), 5.);
  vec4 star = glow(ramp(veins * .9 + n * .3), veins * 1.6 + n * .9 + pow(1. - z, 3.) * 1.4) * ball;
  vec4 halo = glow(ramp(.35), exp(-max(r - 1., 0.) * 4.) * .7 * (.8 + .4 * fbm(p * 2. + uTime * .2)));
  return star + halo * (1. - star.a) * smoothstep(.97, 1., r);
}`

/** A ball of plasma that churns inside its own halo. */
export function LivingStar({ colors = ["#7e22ce", "#e879f9", "#fef3c7"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
