import * as React from "react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasObject } from "@/components/swank/canvas-object"

const start = [
  { id: "plan", label: "Launch plan", x: 40, y: 48, width: 210, text: "Ship the beta to forty teams, then open the waitlist." },
  { id: "music", label: "Now playing", x: 300, y: 92, width: 200, text: "Slow Tide by Marlow Fen" },
]
export default function Demo() {
  const [items, setItems] = React.useState(start)
  const [selected, setSelected] = React.useState("plan")
  return (
    <div className="relative mx-auto h-72 w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <CanvasGrid />
      {items.map((item) => (
        <CanvasObject
          key={item.id}
          label={item.label}
          x={item.x}
          y={item.y}
          width={item.width}
          selected={selected === item.id}
          onSelect={() => setSelected(item.id)}
          onMove={(x, y) => setItems((old) => old.map((one) => (one.id === item.id ? { ...one, x, y } : one)))}
          className="bg-card p-4 text-[13px] shadow-sm"
        >
          <p className="font-medium">{item.label}</p>
          <p className="mt-1 leading-5 text-muted-foreground">{item.text}</p>
        </CanvasObject>
      ))}
    </div>
  )
}
