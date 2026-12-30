import * as React from "react"

import { type Tone } from "@/components/swank/badge"
import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasShape, type ShapeKind, shapeKinds } from "@/components/swank/canvas-shape"

const toneOf: Record<ShapeKind, Tone> = {
  rectangle: "blue",
  pill: "green",
  ellipse: "violet",
  diamond: "amber",
  triangle: "red",
  hexagon: "blue",
  slant: "gray",
  cylinder: "green",
}
export default function Demo() {
  const [shapes, setShapes] = React.useState(() =>
    shapeKinds.map((kind, i) => ({
      id: kind,
      kind,
      tone: toneOf[kind],
      text: kind[0].toUpperCase() + kind.slice(1),
      x: 36 + (i % 4) * 156,
      y: 36 + Math.floor(i / 4) * 124,
      width: 124,
      height: 88,
    }))
  )
  const [selected, setSelected] = React.useState<string>("diamond")
  const change = (id: string, next: object) => setShapes((old) => old.map((shape) => (shape.id === id ? { ...shape, ...next } : shape)))
  return (
    <div className="relative mx-auto h-72 w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <CanvasGrid />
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
    </div>
  )
}
