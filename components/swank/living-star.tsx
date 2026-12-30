import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  p -= (uPointer - .5) * uHover * .15;
  float r = length(p) / .66, px = 3. / min(uSize.x, uSize.y);
  float z = sqrt(max(1. - r * r, 0.)); vec2 q = p / (.55 + z * .9) * 2.1;
  float flow = fbm(q * 1.2 + uTime * .05), n = fbm(q + flow * 2.1 - uTime * .035);
  float heat = smoothstep(.22, .8, n), vein = pow(1. - abs(n * 2. - 1.), 9.);
  // Bright toward the limb, as if the shell were lit from inside.
  float rim = pow(1. - z, 2.4);
  vec3 body = mix(ramp(heat * .8) * (.32 + heat * .8), ramp(.75), rim * .75) + uC * (vein * .55 + pow(rim, 3.) * .5);
  if (uDark < .5) body = mix(body, vec3(1), .1);
  float ball = smoothstep(1. + px, 1. - px, r), out_ = max(r - 1., 0.);
  float wisps = .7 + .6 * fbm(normalize(p + 1e-4) * 2.4 + vec2(uTime * .08, out_ * 1.5));
  vec4 halo = glow(ramp(.55 - out_ * .5), (exp(-out_ * 3.2) * .55 + exp(-out_ * 20.) * .9) * wisps * (uDark > .5 ? 1. : .7));
  return mix(halo, solid(body), ball);
}`

/** A ball of plasma that churns inside its own halo. */
export function LivingStar({ colors = ["#7e22ce", "#ec4899", "#fde68a"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} maxPixels={1_200_000} colors={colors} {...props} />
}
