import * as React from "react"
import { RotateCw, SquareRoundCorner } from "lucide-react"

import { ScrubField } from "@/components/swank/scrub-field"

export default function Demo() {
  const [box, setBox] = React.useState({ width: 148, height: 84, angle: -4, radius: 18 })
  const set = (key: keyof typeof box) => (value: number) => setBox((old) => ({ ...old, [key]: value }))
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-6">
      <div className="flex h-36 items-center justify-center">
        <span
          className="block bg-linear-to-br from-sky-400 to-indigo-600"
          style={{ width: box.width, height: box.height, borderRadius: box.radius, rotate: `${box.angle}deg` }}
        />
      </div>
      <div className="grid w-full grid-cols-2 gap-2">
        <ScrubField label="Width" mark="W" value={box.width} onValueChange={set("width")} min={20} max={280} />
        <ScrubField label="Height" mark="H" value={box.height} onValueChange={set("height")} min={20} max={140} />
        <ScrubField label="Angle" mark={<RotateCw />} value={box.angle} onValueChange={set("angle")} unit="°" min={-180} max={180} />
        <ScrubField label="Corner radius" mark={<SquareRoundCorner />} value={box.radius} onValueChange={set("radius")} min={0} max={70} />
      </div>
    </div>
  )
}
