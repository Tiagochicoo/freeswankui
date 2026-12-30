import { HelixGallery } from "@/components/swank/helix-gallery"
import { images } from "../sample-images"

export default function Demo() {
  return <HelixGallery images={images} className="max-w-3xl" />
}
