import { RulerCursor } from "@/components/swank/ruler-cursor"
import { images } from "../sample-images"

export default function Demo() {
  return (
    <RulerCursor idle className="flex h-96 w-full items-center justify-center rounded-2xl bg-muted/30 pt-5 pl-5 ring-1 ring-border">
      <div className="flex w-72 gap-4 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border sm:w-80">
        <img src={images[2].src} alt={images[2].alt} draggable={false} className="size-24 rounded-lg object-cover" />
        <div className="min-w-0 py-1">
          <h2 className="font-semibold tracking-[-0.02em]">Pine valley</h2>
          <p className="mt-1 text-sm text-muted-foreground">Two nights, breakfast</p>
          <p className="mt-3 text-sm font-medium tabular-nums">$184.00</p>
        </div>
      </div>
      <p className="absolute bottom-4 left-9 text-xs text-muted-foreground">Press and drag to measure</p>
    </RulerCursor>
  )
}
