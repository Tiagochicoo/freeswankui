import { ImageEffect, type ImageEffectProps } from "@/components/swank/image-effect"

const fragment = /* glsl */ `
uniform float uDots;
vec4 draw(vec2 uv, vec2 p) {
  vec2 at = (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y);
  vec2 g = turn(.5) * p * uDots * .5, id = turn(-.5) * (floor(g) + .5) / (uDots * .5);
  vec2 idUv = id * min(uSize.x, uSize.y) / uSize * .5 + .5;
  vec3 color = photo(uImageA, uRatioA, clamp(idUv, .002, .998)).rgb;
  float light = dot(color, vec3(.3, .59, .11));
  float amount = uDark > .5 ? light : 1. - light;
  float size = .16 + .52 * sqrt(amount) + .06 * sin(uTime * 1.5 + id.x * 3. + id.y * 2.) + uHover * .3 * exp(-length(id - at) * 4.);
  float a = smoothstep(.06, -.06, length(fract(g) - .5) - size);
  vec3 paper = uDark > .5 ? vec3(.04) : vec3(.98);
  return solid(mix(paper, uDark > .5 ? color * 1.15 : color * .9, a));
}`

/** A picture printed as dots that swell under the pointer. */
export function HalftoneImage({ dots = 46, ...props }: ImageEffectProps & { dots?: number }) {
  return <ImageEffect fragment={fragment} uniforms={{ uDots: dots }} {...props} />
}
