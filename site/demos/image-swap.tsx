import { ImageSwap } from "@/components/swank/image-swap"
import { images } from "../sample-images"

export default function Demo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-2 gap-3">
      {(["liquid", "burn", "pixels", "blinds"] as const).map((effect, i) => (
        <ImageSwap key={effect} effect={effect} hold={2600 + i * 500} images={[...images.slice(i * 2), ...images.slice(0, i * 2)]} className="h-40 rounded-xl" />
      ))}
    </div>
  )
}
