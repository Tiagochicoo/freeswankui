import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
// One curtain: a soft lower hem and long rays that thin out toward the sky.
vec4 curtain(vec2 p, float i) {
  float x = p.x * (.62 + i * .16) + i * 3.7;
  float hem = -.38 + i * .2 + .2 * sin(x * 1.15 + uTime * .16 + i) + .1 * sin(x * 2.6 - uTime * .22 + i * 2.);
  x += .1 * sin(p.y * 2.2 + uTime * .2 + i); float up = p.y - hem;
  float rays = .3 + 1.1 * noise(vec2(x * 5. + uTime * .18, i * 5.)) * (.45 + .8 * noise(vec2(x * 19. - uTime * .24, i * 3.)));
  float reach = 1.1 + .9 * noise(vec2(x * 2.4 - uTime * .1, i * 7.));
  float light = smoothstep(-.09, .09, up) * exp(-max(up, 0.) * reach * 1.5) * rays + exp(-up * up * 90.) * .22;
  return glow(ramp(i * .34 + clamp(up, 0., 1.) * .55), light * (uDark > .5 ? 1.25 : .72));
}
vec4 draw(vec2 uv, vec2 p) {
  p.x += (uPointer.x - .5) * uHover * .2;
  vec4 sum = vec4(0);
  for (float i = 0.; i < 3.; i++) { vec4 layer = curtain(p, i); sum = layer + sum * (1. - layer.a); }
  return sum;
}`

/** Curtains of light that hang and sway above a horizon. */
export function NorthernVeil({ colors = ["#2dd4bf", "#38bdf8", "#818cf8"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
