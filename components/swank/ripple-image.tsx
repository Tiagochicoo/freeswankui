import { ImageEffect, type ImageEffectProps } from "@/components/swank/image-effect"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec2 at = (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y);
  vec2 d = p - at; float r = length(d);
  float ring = sin(r * 22. - uTime * 7.) * exp(-r * 2.6) * uHover;
  // Drops fall now and then, wherever.
  for (int i = 0; i < 3; i++) {
    float beat = uTime * .4 + float(i) * .37, age = fract(beat);
    vec2 spot = (hash2(vec2(floor(beat), float(i) * 7.3)) * 2. - 1.) * uSize / min(uSize.x, uSize.y) * .8;
    float far = length(p - spot);
    ring += sin((far - age * 1.1) * 38.) * exp(-abs(far - age * 1.1) * 11.) * (1. - age) * (1. - age) * .7;
  }
  vec2 calm = vec2(noise(uv * 5. + uTime * .35), noise(uv * 5. - uTime * .3 + 9.)) - .5;
  vec2 bend = calm * .022 + d / (r + .02) * ring * .03;
  vec3 color = photo(uImageA, uRatioA, uv + bend).rgb;
  return solid(color + ring * .1 + pow(max(calm.x + calm.y, 0.), 2.) * .25);
}`

/** A picture under water that stirs around the pointer. */
export function RippleImage(props: ImageEffectProps) {
  return <ImageEffect fragment={fragment} {...props} />
}
