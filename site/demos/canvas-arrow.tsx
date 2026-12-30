import * as React from "react"

import { CanvasArrow } from "@/components/swank/canvas-arrow"
import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasShape } from "@/components/swank/canvas-shape"

const start = {
  a: { x: 40, y: 40, width: 120, height: 72, text: "Draft" },
  b: { x: 276, y: 120, width: 124, height: 84, text: "Good?" },
  c: { x: 500, y: 40, width: 120, height: 72, text: "Publish" },
  d: { x: 500, y: 184, width: 120, height: 72, text: "Fix it" },
}
type Id = keyof typeof start
export default function Demo() {
  const [items, setItems] = React.useState(start)
  const look = { a: ["rectangle", "blue"], b: ["diamond", "amber"], c: ["pill", "green"], d: ["rectangle", "red"] } as const
  return (
    <div className="relative mx-auto h-72 w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <CanvasGrid />
      <CanvasArrow from={items.a} to={items.b} />
      <CanvasArrow from={items.b} to={items.c} shape="stepped" tone="green" label="Yes" />
      <CanvasArrow from={items.b} to={items.d} shape="stepped" tone="red" dashed label="No" />
      {(Object.keys(items) as Id[]).map((id) => (
        <CanvasShape
          key={id}
          {...items[id]}
          kind={look[id][0]}
          tone={look[id][1]}
          onMove={(x, y) => setItems((old) => ({ ...old, [id]: { ...old[id], x, y } }))}
        />
      ))}
    </div>
  )
}
