import { ImageEffect } from "@/components/swank/image-effect"
import { images } from "../sample-images"

const fragment = `
vec4 draw(vec2 uv, vec2 p) {
  vec2 bend = vec2(sin(uv.y * 12. + uTime), cos(uv.x * 9. + uTime)) * .012;
  return photo(uImageA, uRatioA, uv + bend);
}`

export default function Demo() {
  return <ImageEffect {...images[7]} fragment={fragment} className="h-80 w-full max-w-lg rounded-2xl" />
}
