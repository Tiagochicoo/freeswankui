import { ImageEffect, type ImageEffectProps } from "@/components/swank/image-effect"

const fragment = /* glsl */ `
uniform float uBlocks;
vec4 draw(vec2 uv, vec2 p) {
  // Without a pointer the effect strolls on its own.
  vec2 roam = vec2(cos(uTime * .5) * .8, sin(uTime * .8) * .45);
  vec2 at = mix(roam, (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y), uHover);
  vec2 grid = vec2(uBlocks, floor(uBlocks * uSize.y / uSize.x + .5));
  vec2 id = (floor(uv * grid) + .5) / grid;
  vec2 idp = (id * 2. - 1.) * uSize / min(uSize.x, uSize.y);
  float near = smoothstep(.72, .3, length(idp - at) + (hash(floor(uv * grid)) - .5) * .25);
  vec3 blocks = photo(uImageA, uRatioA, id).rgb * (.94 + .12 * hash(floor(uv * grid)));
  return solid(mix(blocks, photo(uImageA, uRatioA, uv).rgb, step(.5, near)));
}`

/** A picture in big pixels that turns sharp around the pointer. */
export function PixelImage({ blocks = 32, ...props }: ImageEffectProps & { blocks?: number }) {
  return <ImageEffect fragment={fragment} uniforms={{ uBlocks: blocks }} {...props} />
}
