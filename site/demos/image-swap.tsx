import { ImageSwap } from "@/components/swank/image-swap"
import { images } from "../sample-images"

const effects = [
  { effect: "liquid", name: "Liquid", note: "Melts sideways" },
  { effect: "burn", name: "Burn", note: "From the middle out" },
  { effect: "pixels", name: "Pixels", note: "Square by square" },
  { effect: "blinds", name: "Blinds", note: "Nine turning slats" },
] as const

export default function Demo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-2 gap-3">
      {effects.map(({ effect, name, note }, i) => (
        <div key={effect} className="relative">
          <ImageSwap effect={effect} hold={2600 + i * 500} images={[...images.slice(i * 2), ...images.slice(0, i * 2)]} className="h-44 w-full rounded-2xl" />
          <p className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-lg bg-black/55 px-2.5 py-1.5 text-xs text-white backdrop-blur-md"><b className="font-semibold">{name}</b><span className="ml-1.5 text-white/85 max-sm:hidden">{note}</span></p>
        </div>
      ))}
    </div>
  )
}
