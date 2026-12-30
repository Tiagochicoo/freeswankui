import { HalftoneImage } from "@/components/swank/halftone-image"
import { images } from "../sample-images"

export default function Demo() {
  return <HalftoneImage {...images[3]} className="h-80 w-full max-w-lg rounded-2xl" />
}
