import { SpinStage } from "@/components/swank/spin-stage"
import { images } from "../sample-images"

export default function Demo() {
  return (
    <SpinStage
      images={images}
      className="max-w-3xl"
      pose={(offset) => ({ transform: `translate(${offset * 105}%, ${Math.abs(offset) * 14}px) rotate(${offset * 4}deg)`, opacity: 1.2 - Math.abs(offset) / 3.4 })}
    />
  )
}
