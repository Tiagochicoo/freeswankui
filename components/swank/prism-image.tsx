import { ImageEffect, type ImageEffectProps } from "@/components/swank/image-effect"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  // Without a pointer the effect strolls on its own.
  vec2 roam = vec2(cos(uTime * .5) * .8, sin(uTime * .8) * .45);
  vec2 at = mix(roam, (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y), uHover);
  vec2 d = p - at; float near = exp(-length(d) * 1.6) * (.45 + .55 * uHover);
  vec2 drift = vec2(cos(uTime * .7), sin(uTime * .9)) * .005;
  vec2 split = drift + d * near * .055;
  vec2 zoom = uv - d * near * .035;
  return solid(vec3(photo(uImageA, uRatioA, zoom + split).r, photo(uImageA, uRatioA, zoom).g, photo(uImageA, uRatioA, zoom - split).b));
}`

/** A picture whose colors split and lean away from the pointer. */
export function PrismImage(props: ImageEffectProps) {
  return <ImageEffect fragment={fragment} {...props} />
}
