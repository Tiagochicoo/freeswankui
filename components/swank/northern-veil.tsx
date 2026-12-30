import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec4 sum = vec4(0);
  for (float i = 0.; i < 3.; i++) {
    float x = p.x * (.7 + i * .2) + i * 4.;
    float base = -.25 + i * .22 + .3 * sin(x * 1.3 + uTime * .3 + i) + .16 * (fbm(vec2(x * 1.5, uTime * .15 + i * 9.)) - .5) * 4.;
    float up = p.y - base;
    float strands = .35 + .9 * noise(vec2(x * 9. + uTime * .4, i * 5.)) * noise(vec2(x * 23., uTime * .3));
    float curtain = smoothstep(-.05, .02, up) * exp(-max(up, 0.) * 2.2) * strands + exp(-abs(up) * 26.) * .7;
    vec4 layer = glow(ramp(i * .5 + up * .3), curtain * .95);
    sum = layer + sum * (1. - layer.a);
  }
  return sum;
}`

/** Curtains of light that hang and sway above a horizon. */
export function NorthernVeil({ colors = ["#22d3ee", "#34d399", "#818cf8"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
