import * as React from "react"

import { AlignmentGuides, type Guide, snapRect } from "@/components/swank/alignment-guides"
import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasObject } from "@/components/swank/canvas-object"

const start = [
  { id: "a", x: 40, y: 44, width: 130, height: 84, color: "bg-sky-400" },
  { id: "b", x: 420, y: 44, width: 130, height: 84, color: "bg-violet-400" },
  { id: "c", x: 40, y: 178, width: 220, height: 72, color: "bg-emerald-400" },
  { id: "d", x: 230, y: 44, width: 130, height: 84, color: "bg-amber-400" },
]
export default function Demo() {
  const [items, setItems] = React.useState(start)
  const [guides, setGuides] = React.useState<Guide[]>(() => snapRect(start[3], start.slice(0, 3)).guides)
  return (
    <div className="relative mx-auto h-72 w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <CanvasGrid />
      {items.map((item) => (
        <CanvasObject
          key={item.id}
          {...item}
          label={`Shape ${item.id}`}
          onMove={(x, y) => {
            const snap = snapRect(
              { ...item, x, y },
              items.filter((other) => other.id !== item.id)
            )
            setGuides(snap.guides)
            setItems((old) => old.map((other) => (other.id === item.id ? { ...item, x: snap.x, y: snap.y } : other)))
          }}
          onMoveEnd={() => setGuides([])}
          className={item.color}
        />
      ))}
      <AlignmentGuides guides={guides} />
    </div>
  )
}
