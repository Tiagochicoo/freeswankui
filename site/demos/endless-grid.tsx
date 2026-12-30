import { EndlessGrid } from "@/components/swank/endless-grid"
import { images } from "../sample-images"

export default function Demo() {
  return <EndlessGrid images={images} className="max-w-3xl rounded-2xl" />
}
