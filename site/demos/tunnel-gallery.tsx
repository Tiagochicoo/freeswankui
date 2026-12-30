import { TunnelGallery } from "@/components/swank/tunnel-gallery"
import { images } from "../sample-images"

export default function Demo() {
  return <TunnelGallery images={images} className="max-w-3xl rounded-2xl" />
}
