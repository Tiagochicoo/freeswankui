import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  p -= (uPointer * 2. - 1.) * uHover * .25;
  float r = length(p), a = atan(p.y, p.x), sum = 0.;
  for (float i = 0.; i < 14.; i++) {
    float at = hash(vec2(i, 3.)) * PI * 2. + uTime * (hash(vec2(i, 8.)) - .5) * .25;
    float off = abs(sin((a - at) * .5)) * r;
    float width = mix(60., 220., hash(vec2(i, 5.)));
    sum += exp(-off * width) * (.35 + .65 * hash(vec2(i, 1.))) * (.7 + .3 * sin(uTime * 1.3 + i * 2.));
  }
  return glow(ramp(exp(-r * 1.6) + .1), sum * exp(-r * .7) * 1.5 + .09 / (r * r * 9. + .03) + exp(-r * 1.8) * .35);
}`

/** Thin beams shooting out of a bright point. */
export function BeamCore({ colors = ["#4f46e5", "#8b5cf6", "#f5d0fe"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
