import * as React from "react"

import { CanvasObject } from "@/components/swank/canvas-object"
import { alignRect, ShapeInspector } from "@/components/swank/shape-inspector"

const page = { x: 0, y: 0, width: 220, height: 300 }
export default function Demo() {
  const [shape, setShape] = React.useState({ x: 34, y: 60, width: 130, height: 96, angle: 0, radius: 20, opacity: 100, fill: "#6366f1" })
  return (
    <div className="flex flex-wrap items-start justify-center gap-4">
      <div className="relative h-[300px] w-[220px] overflow-hidden rounded-2xl bg-muted/50 ring-1 ring-border/70">
        <CanvasObject
          label="Card"
          x={shape.x}
          y={shape.y}
          width={shape.width}
          height={shape.height}
          tilt={shape.angle}
          onMove={(x, y) => setShape((old) => ({ ...old, x, y }))}
          style={{ background: shape.fill, opacity: shape.opacity / 100, borderRadius: shape.radius }}
        />
      </div>
      <ShapeInspector
        title="Card"
        shape={shape}
        onShapeChange={(change) => setShape((old) => ({ ...old, ...change }))}
        onAlign={(to) => setShape((old) => ({ ...old, ...alignRect(old, page, to) }))}
      />
    </div>
  )
}
