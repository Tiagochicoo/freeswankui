import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec2 q = turn(-.7) * p; float sum = 0.;
  for (float i = 0.; i < 3.; i++) {
    float s = 5. + i * 5., x = q.x * s + i * 3., id = floor(x), h = hash(vec2(id, i));
    float d = abs(fract(x) - .5) / s;
    float run = fract(q.y * .16 + h * 7. - uTime * (.04 + h * .08));
    float touch = 1. + uHover * 2. * exp(-abs(q.x - (turn(-.7) * ((uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y))).x) * 5.);
    sum += step(.45, h) * exp(-d * (60. + h * 160.)) * pow(sin(run * PI), 5.) * touch;
  }
  return glow(ramp(sum), sum * 1.7);
}`

/** Diagonal strips of light that slide past at their own pace. */
export function SlantRays({ colors = ["#64748b", "#94a3b8", "#f1f5f9"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
