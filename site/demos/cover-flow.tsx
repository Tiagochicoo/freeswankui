import { CoverFlow } from "@/components/swank/cover-flow"
import { images } from "../sample-images"

export default function Demo() {
  return <CoverFlow images={images} captions className="max-w-3xl" />
}
