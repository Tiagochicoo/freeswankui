import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float size = 30.; vec2 g = turn(.35) * p * size, id = turn(-.35) * (floor(g) + .5) / size;
  id -= (uPointer * 2. - 1.) * uHover * .12;
  float r = length(id), a = atan(id.y, id.x);
  float arm = .5 + .5 * sin(a * 3. - log(r + .12) * 4.2 - uTime * .4);
  float n = pow(arm, 1.7) * smoothstep(.04, .4, r) * smoothstep(2., .5, r);
  float soft = size * 1.6 / min(uSize.x, uSize.y), d = length(fract(g) - .5) - .6 * sqrt(n);
  float alpha = smoothstep(soft, -soft, d) * smoothstep(.004, .03, n);
  return vec4(ramp(r * .62 + (1. - arm) * .2) * alpha, alpha);
}`

/** Spiral arms drawn with a turning screen of dots. */
export function HalftoneSpin({ colors = ["#fb7185", "#c084fc", "#6366f1"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} maxPixels={2_000_000} colors={colors} {...props} />
}
