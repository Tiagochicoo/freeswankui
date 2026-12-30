import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float size = 13.; vec2 g = p * size, id = floor(g) + .5, f = abs(fract(g) - .5);
  vec2 from = (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y) * uHover;
  float wave = .5 + .5 * sin(length(id / size - from) * 7. - uTime * 1.2);
  wave = pow(wave, 2.) * (.75 + .25 * hash(id));
  float box = max(f.x, f.y), lamp = smoothstep(.4, .34, box);
  return glow(ramp(wave), lamp * (.1 + wave * 1.5) + exp(-length(f) * 9.) * wave);
}`

/** A wall of square lamps showing slow rings of light. */
export function LedWall({ colors = ["#7c3aed", "#d946ef", "#fbcfe8"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} colors={colors} {...props} />
}
