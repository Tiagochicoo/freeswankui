import { RingGallery } from "@/components/swank/ring-gallery"
import { images } from "../sample-images"

export default function Demo() {
  return <RingGallery images={images} captions className="max-w-3xl" />
}
