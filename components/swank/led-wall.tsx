import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fragment = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  float size = 18.; vec2 g = p * size, id = floor(g) + .5, f = fract(g) - .5, at = id / size;
  vec2 from = (uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y) * uHover;
  float wave = .5 + .5 * sin(length((at - from) * vec2(1, 1.25)) * 4.2 - uTime * .7 + sin(at.x * 1.6 + uTime * .2) * .9);
  wave = pow(wave, 2.6) * (.7 + .3 * hash(id)) * (.85 + .15 * sin(uTime * 1.5 + hash(id + 9.) * 40.));
  vec2 box = abs(f) - .22; float d = length(max(box, 0.)) + min(max(box.x, box.y), 0.) - .1;
  float px = size * 2. / min(uSize.x, uSize.y), lamp = smoothstep(px * .6, -px * .6, d);
  float lens = 1. - .45 * smoothstep(0., .45, length(f - vec2(-.08, .1)));
  return glow(ramp(wave * 1.1), lamp * (.06 + wave * 1.7) * lens + exp(-max(d, 0.) * 9.) * wave * .22);
}`

/** A wall of square lamps showing slow rings of light. */
export function LedWall({ colors = ["#4f46e5", "#a855f7", "#fbcfe8"], ...props }: BackdropProps) {
  return <ShaderCanvas fragment={fragment} maxPixels={1_600_000} colors={colors} {...props} />
}
