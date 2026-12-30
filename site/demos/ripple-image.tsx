import { RippleImage } from "@/components/swank/ripple-image"
import { images } from "../sample-images"

export default function Demo() {
  return <RippleImage {...images[1]} className="h-80 w-full max-w-lg rounded-2xl" />
}
