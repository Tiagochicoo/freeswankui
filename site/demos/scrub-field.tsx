import * as React from "react"
import { RotateCw, SquareRoundCorner } from "lucide-react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { ScrubField } from "@/components/swank/scrub-field"

import { Photo } from "../canvas-art"

export default function Demo() {
  const [box, setBox] = React.useState({ width: 188, height: 124, angle: -4, radius: 18 })
  const set = (key: keyof typeof box) => (value: number) => setBox((old) => ({ ...old, [key]: value }))
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border">
      <div className="relative flex h-52 items-center justify-center overflow-hidden border-b border-border/70 bg-muted/40">
        <CanvasGrid />
        <div
          className="relative overflow-hidden shadow-[0_2px_4px_rgb(0_0_0/0.12),0_18px_36px_-14px_rgb(0_0_0/0.5)] outline-[1.5px] outline-offset-3 outline-brand-500"
          style={{ width: box.width, height: box.height, borderRadius: box.radius, rotate: `${box.angle}deg` }}
        >
          <Photo name="violet" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 p-3">
        <ScrubField label="Width" mark="W" value={box.width} onValueChange={set("width")} min={20} max={280} />
        <ScrubField label="Height" mark="H" value={box.height} onValueChange={set("height")} min={20} max={170} />
        <ScrubField label="Angle" mark={<RotateCw />} value={box.angle} onValueChange={set("angle")} unit="°" min={-180} max={180} />
        <ScrubField label="Corner radius" mark={<SquareRoundCorner />} value={box.radius} onValueChange={set("radius")} min={0} max={85} />
      </div>
    </div>
  )
}
