import { RingGallery } from "@/components/swank/ring-gallery"
import { images } from "../../sample-images"

export default function Example() {
  return <RingGallery flat images={images} className="max-w-3xl" />
}
