import { ImageEffect, type ImageEffectProps } from "@/components/swank/image-effect"

const fragment = /* glsl */ `
uniform float uBlocks;
vec4 draw(vec2 uv, vec2 p) {
  vec2 at = (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y);
  vec2 grid = vec2(uBlocks, floor(uBlocks * uSize.y / uSize.x + .5));
  vec2 id = (floor(uv * grid) + .5) / grid;
  vec2 idp = (id * 2. - 1.) * uSize / min(uSize.x, uSize.y);
  float near = uHover * smoothstep(.75, .3, length(idp - at) + (hash(floor(uv * grid)) - .5) * .25);
  vec3 blocks = photo(uImageA, uRatioA, id).rgb * (.94 + .12 * hash(floor(uv * grid)));
  return solid(mix(blocks, photo(uImageA, uRatioA, uv).rgb, step(.5, near)));
}`

/** A picture in big pixels that turns sharp around the pointer. */
export function PixelImage({ blocks = 32, ...props }: ImageEffectProps & { blocks?: number }) {
  return <ImageEffect fragment={fragment} uniforms={{ uBlocks: blocks }} {...props} />
}
