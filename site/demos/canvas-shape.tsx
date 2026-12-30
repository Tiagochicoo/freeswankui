import * as React from "react"

import { type Tone } from "@/components/swank/badge"
import { CanvasArrow } from "@/components/swank/canvas-arrow"
import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasShape, type ShapeKind } from "@/components/swank/canvas-shape"

import { Scene } from "../canvas-art"

type Shape = { id: string; kind: ShapeKind; tone: Tone; text: string; x: number; y: number; width: number; height: number }
const start: Shape[] = [
  { id: "start", kind: "pill", tone: "green", text: "Parcel returned", x: 26, y: 52, width: 124, height: 56 },
  { id: "scan", kind: "slant", tone: "gray", text: "Scan the label", x: 188, y: 52, width: 132, height: 56 },
  { id: "check", kind: "diamond", tone: "amber", text: "Damaged?", x: 358, y: 24, width: 128, height: 112 },
  { id: "photo", kind: "rectangle", tone: "red", text: "Take two photos", x: 556, y: 52, width: 94, height: 56 },
  { id: "clean", kind: "hexagon", tone: "blue", text: "Clean and fold", x: 358, y: 218, width: 128, height: 72 },
  { id: "stock", kind: "cylinder", tone: "violet", text: "Back in stock", x: 196, y: 208, width: 116, height: 92 },
  { id: "mail", kind: "ellipse", tone: "blue", text: "Refund sent", x: 26, y: 218, width: 124, height: 72 },
  { id: "alert", kind: "triangle", tone: "red", text: "Ask Tom", x: 554, y: 210, width: 98, height: 88 },
]
const joins = [
  ["start", "scan"],
  ["scan", "check"],
  ["check", "photo", "Yes"],
  ["check", "clean", "No"],
  ["clean", "stock"],
  ["stock", "mail"],
  ["photo", "alert"],
]
export default function Demo() {
  const [shapes, setShapes] = React.useState(start)
  const [selected, setSelected] = React.useState("check")
  const change = (id: string, next: Partial<Shape>) => setShapes((old) => old.map((shape) => (shape.id === id ? { ...shape, ...next } : shape)))
  const find = (id: string) => shapes.find((shape) => shape.id === id)!
  return (
    <Scene height={330} crop={{ x: 336, width: 336 }}>
      <CanvasGrid />
      {joins.map(([from, to, label]) => (
        <CanvasArrow key={from + to} from={find(from)} to={find(to)} label={label} />
      ))}
      {shapes.map((shape) => (
        <CanvasShape
          key={shape.id}
          {...shape}
          selected={shape.id === selected}
          onSelect={() => setSelected(shape.id)}
          onMove={(x, y) => change(shape.id, { x, y })}
          onTextChange={(text) => change(shape.id, { text })}
        />
      ))}
    </Scene>
  )
}
