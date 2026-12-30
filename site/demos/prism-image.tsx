import { PrismImage } from "@/components/swank/prism-image"
import { images } from "../sample-images"

export default function Demo() {
  return <PrismImage {...images[2]} className="h-80 w-full max-w-lg rounded-2xl" />
}
