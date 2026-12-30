import { LensImage } from "@/components/swank/lens-image"
import { images } from "../sample-images"

export default function Demo() {
  return <LensImage {...images[5]} className="max-w-xl" />
}
