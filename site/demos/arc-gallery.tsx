import { ArcGallery } from "@/components/swank/arc-gallery"
import { images } from "../sample-images"

export default function Demo() {
  return <ArcGallery images={images} captions className="max-w-3xl" />
}
