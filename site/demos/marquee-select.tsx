import * as React from "react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasObject } from "@/components/swank/canvas-object"
import { MarqueeSelect } from "@/components/swank/marquee-select"
import { boundsOf, SelectionBox } from "@/components/swank/selection-box"

const colors = ["bg-sky-400", "bg-violet-400", "bg-emerald-400", "bg-amber-400", "bg-rose-400", "bg-teal-400", "bg-indigo-400", "bg-orange-400"]
const start = colors.map((color, i) => ({
  id: color,
  x: 40 + (i % 4) * 134,
  y: 40 + Math.floor(i / 4) * 116 + (i % 3) * 8,
  width: 88 + (i % 3) * 14,
  height: 72,
}))
export default function Demo() {
  const [items, setItems] = React.useState(start)
  const [selected, setSelected] = React.useState([colors[1], colors[2]])
  const bounds = boundsOf(items.filter((item) => selected.includes(item.id)))
  const move = (id: string, x: number, y: number) =>
    setItems((old) => {
      const from = old.find((item) => item.id === id)!
      return old.map((item) => (selected.includes(item.id) || item.id === id ? { ...item, x: item.x + x - from.x, y: item.y + y - from.y } : item))
    })
  return (
    <div className="relative mx-auto h-72 w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <CanvasGrid />
      <MarqueeSelect items={items} selected={selected} onSelectedChange={setSelected}>
        {items.map((item, i) => (
          <CanvasObject
            key={item.id}
            {...item}
            label={`Shape ${i + 1}`}
            selected={selected.includes(item.id)}
            onSelect={(add) =>
              setSelected((old) => (add ? (old.includes(item.id) ? old.filter((id) => id !== item.id) : [...old, item.id]) : [item.id]))
            }
            onMove={(x, y) => move(item.id, x, y)}
            className={item.id}
          />
        ))}
        {bounds && selected.length > 1 && <SelectionBox rect={bounds} label={`${selected.length} selected`} />}
      </MarqueeSelect>
    </div>
  )
}
