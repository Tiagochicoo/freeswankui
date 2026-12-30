import { CompareSlider } from "@/components/swank/compare-slider"
import { images } from "../sample-images"

export default function Demo() {
  return <CompareSlider before={{ ...images[1], className: "brightness-90 contrast-75 saturate-[0.3]" }} after={images[1]} labels={["Raw", "Edited"]} className="max-w-xl" />
}
