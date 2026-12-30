import { SliceGallery } from "@/components/swank/slice-gallery"
import { images } from "../sample-images"

export default function Demo() {
  return <SliceGallery images={images.slice(0, 7).map((image) => ({ ...image, title: image.alt }))} defaultOpen={3} className="max-w-3xl" />
}
