import { OrbitGallery } from "@/components/swank/orbit-gallery"
import { images } from "../sample-images"

export default function Demo() {
  return <OrbitGallery images={images} className="max-w-3xl" />
}
