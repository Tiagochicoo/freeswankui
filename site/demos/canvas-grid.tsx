import * as React from "react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { SegmentedControl } from "@/components/swank/segmented-control"

const variants = ["dots", "lines", "crosses"] as const
export default function Demo() {
  const [variant, setVariant] = React.useState<(typeof variants)[number]>("lines")
  const [zoom, setZoom] = React.useState(1)
  const [pan, setPan] = React.useState({ x: 0, y: 0 })
  return (
    <div
      className="relative mx-auto h-72 w-full max-w-2xl cursor-grab touch-none overflow-hidden rounded-2xl bg-background ring-1 ring-border/70 active:cursor-grabbing"
      onPointerDown={(event) => event.target === event.currentTarget && event.currentTarget.setPointerCapture(event.pointerId)}
      onPointerMove={(event) =>
        event.currentTarget.hasPointerCapture(event.pointerId) && setPan((old) => ({ x: old.x + event.movementX, y: old.y + event.movementY }))
      }
    >
      <CanvasGrid variant={variant} view={{ ...pan, zoom }} />
      <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2">
        <SegmentedControl label="Grid" options={[...variants]} value={variant} onValueChange={setVariant} />
        <label className="flex h-8 items-center gap-2 rounded-lg bg-background px-3 text-xs text-muted-foreground ring-1 ring-border">
          Zoom
          <input
            type="range"
            min={0.2}
            max={3}
            step={0.05}
            value={zoom}
            onChange={(event) => setZoom(Number(event.target.value))}
            className="w-24 accent-foreground"
          />
          <span className="w-9 text-right tabular-nums">{Math.round(zoom * 100)}%</span>
        </label>
      </div>
    </div>
  )
}
