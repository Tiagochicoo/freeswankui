import { LensImage } from "@/components/swank/lens-image"
import { images } from "../sample-images"

export default function Demo() {
  return <LensImage {...images[2]} className="max-w-xl" />
}
