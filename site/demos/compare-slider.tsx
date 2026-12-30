import { CompareSlider } from "@/components/swank/compare-slider"
import { images } from "../sample-images"

export default function Demo() {
  return <CompareSlider before={{ ...images[1], className: "grayscale" }} after={images[1]} labels={["Raw", "Edited"]} className="max-w-xl" />
}
