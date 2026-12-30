import { RulerCursor } from "@/components/swank/ruler-cursor"

export default function Demo() {
  return (
    <RulerCursor idle className="flex h-72 w-full max-w-2xl items-center justify-center rounded-2xl ring-1 ring-border">
      <div className="flex h-28 w-44 items-center justify-center rounded-xl bg-muted text-sm text-muted-foreground">Drag to measure me</div>
    </RulerCursor>
  )
}
