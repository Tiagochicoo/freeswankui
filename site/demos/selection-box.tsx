import * as React from "react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasObject } from "@/components/swank/canvas-object"
import { SelectionBox } from "@/components/swank/selection-box"

export default function Demo() {
  const [rect, setRect] = React.useState({ x: 170, y: 78, width: 230, height: 140 })
  const [angle, setAngle] = React.useState(-6)
  return (
    <div className="relative mx-auto h-80 w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <CanvasGrid />
      <CanvasObject
        {...rect}
        label="Card"
        tilt={angle}
        onMove={(x, y) => setRect((old) => ({ ...old, x, y }))}
        className="rounded-none bg-linear-to-br from-sky-400 to-indigo-600"
      />
      <SelectionBox rect={rect} onResize={setRect} angle={angle} onRotate={setAngle} />
    </div>
  )
}
