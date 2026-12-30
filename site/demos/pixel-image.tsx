import { PixelImage } from "@/components/swank/pixel-image"
import { images } from "../sample-images"

export default function Demo() {
  return <PixelImage {...images[4]} className="h-80 w-full max-w-lg rounded-2xl" />
}
