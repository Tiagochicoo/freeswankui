import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float size = 24.; vec2 g = p * size, id = (floor(g) + .5) / size;
  float r = length(id), a = atan(id.y, id.x);
  float arm = .5 + .5 * sin(a * 5. + r * 5. - uTime * .7);
  float n = pow(arm, 1.4) * smoothstep(0., .3, r) * smoothstep(2.2, .4, r);
  float d = length(fract(g) - .5) - .66 * sqrt(n);
  float alpha = smoothstep(.07, -.07, d) * step(.02, n);
  return vec4(ramp(r * .7) * alpha, alpha);
}`

/** Spiral arms drawn with a turning screen of dots. */
export function HalftoneSpin({ colors = ["#db2777", "#f472b6", "#7c3aed"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
