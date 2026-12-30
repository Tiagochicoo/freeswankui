import * as React from "react"

import { CanvasArrow } from "@/components/swank/canvas-arrow"
import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasObject } from "@/components/swank/canvas-object"
import { CanvasShape } from "@/components/swank/canvas-shape"

import { AppScreen, Scene } from "../canvas-art"

const start = {
  browse: { x: 20, y: 36, width: 124, height: 248 },
  hut: { x: 228, y: 36, width: 124, height: 248 },
  free: { x: 396, y: 92, width: 104, height: 100 },
  booked: { x: 542, y: 28, width: 110, height: 220 },
  dates: { x: 392, y: 262, width: 112, height: 56 },
}
type Id = keyof typeof start
const screens: Id[] = ["browse", "hut", "booked"]
export default function Demo() {
  const [items, setItems] = React.useState(start)
  const move = (id: Id) => (x: number, y: number) => setItems((old) => ({ ...old, [id]: { ...old[id], x, y } }))
  return (
    <Scene height={346} crop={{ x: 212, width: 460 }}>
      <CanvasGrid />
      <CanvasArrow from={items.browse} to={items.hut} label="Tap" />
      <CanvasArrow from={items.hut} to={items.free} />
      <CanvasArrow from={items.free} to={items.booked} tone="green" />
      <CanvasArrow from={items.free} to={items.dates} shape="stepped" tone="red" dashed label="No" />
      {screens.map((id) => (
        <CanvasObject key={id} {...items[id]} label={`${id} screen`} onMove={move(id)} className="rounded-2xl">
          <div className="size-full overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/10 dark:ring-white/15">
            <AppScreen step={id as "hut"} />
          </div>
        </CanvasObject>
      ))}
      <CanvasShape {...items.free} kind="diamond" tone="amber" text="Free?" onMove={move("free")} />
      <CanvasShape {...items.dates} kind="rectangle" tone="red" text="Pick other dates" onMove={move("dates")} />
    </Scene>
  )
}
