import { ImageEffect, type ImageEffectProps } from "@/components/swank/image-effect"

const fragment = /* glsl */ `
uniform float uRibs;
vec4 draw(vec2 uv, vec2 p) {
  float x = uv.x * uRibs, f = fract(x) - .5;
  float shift = (uPointer.x - .5) * uHover * .06 + sin(uTime * .4) * .012;
  float bend = f * abs(f) * 2.6 / uRibs * 2.;
  vec2 at = vec2((floor(x) + .5) / uRibs + bend + shift, uv.y);
  vec3 color = vec3(photo(uImageA, uRatioA, at + vec2(.004, 0)).r, photo(uImageA, uRatioA, at).g, photo(uImageA, uRatioA, at - vec2(.004, 0)).b);
  float shade = .86 + .22 * smoothstep(-.5, .3, f) + pow(abs(f) * 2., 18.) * .22;
  return solid(color * shade);
}`

/** A picture behind ribbed glass that shifts as you move. */
export function FlutedImage({ ribs = 16, ...props }: ImageEffectProps & { ribs?: number }) {
  return <ImageEffect fragment={fragment} uniforms={{ uRibs: ribs }} {...props} />
}
