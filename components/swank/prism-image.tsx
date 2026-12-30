import { ImageEffect, type ImageEffectProps } from "@/components/swank/image-effect"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec2 at = (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y);
  vec2 d = p - at; float near = exp(-length(d) * 1.6) * uHover;
  vec2 drift = vec2(cos(uTime * .7), sin(uTime * .9)) * .005;
  vec2 split = drift + d * near * .055;
  vec2 zoom = uv - d * near * .035;
  return solid(vec3(photo(uImageA, uRatioA, zoom + split).r, photo(uImageA, uRatioA, zoom).g, photo(uImageA, uRatioA, zoom - split).b));
}`

/** A picture whose colors split and lean away from the pointer. */
export function PrismImage(props: ImageEffectProps) {
  return <ImageEffect fragment={fragment} {...props} />
}
