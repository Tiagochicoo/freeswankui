import { FlutedImage } from "@/components/swank/fluted-image"
import { images } from "../sample-images"

export default function Demo() {
  return <FlutedImage {...images[0]} className="h-80 w-full max-w-lg rounded-2xl" />
}
