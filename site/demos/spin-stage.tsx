import { SpinStage } from "@/components/swank/spin-stage"
import { images } from "../sample-images"

export default function Demo() {
  return (
    <SpinStage
      images={images}
      className="max-w-3xl"
      pose={(offset) => ({ transform: `translate(${offset * 108}%, ${Math.abs(offset) * 14 - 18}px) rotate(${offset * 4}deg)`, opacity: 4 - Math.abs(offset), fade: Math.min(0.7, Math.max(0, Math.abs(offset) - 0.5) / 4) })}
      captions
    />
  )
}
