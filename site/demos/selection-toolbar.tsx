import * as React from "react"
import { Copy, LockKeyhole, LockOpen, Trash2 } from "lucide-react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasObject } from "@/components/swank/canvas-object"
import { SelectionToolbar } from "@/components/swank/selection-toolbar"

const colors = [
  { name: "Sky", value: "#38bdf8" },
  { name: "Violet", value: "#a78bfa" },
  { name: "Green", value: "#34d399" },
  { name: "Amber", value: "#fbbf24" },
]
export default function Demo() {
  const [rect, setRect] = React.useState({ x: 190, y: 116, width: 210, height: 110 })
  const [color, setColor] = React.useState(colors[1].value)
  const [locked, setLocked] = React.useState(false)
  const [copies, setCopies] = React.useState(0)
  return (
    <div className="relative mx-auto h-72 w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <CanvasGrid />
      {Array.from({ length: copies }, (_, i) => (
        <CanvasObject
          key={i}
          {...rect}
          x={rect.x + (copies - i) * 12}
          y={rect.y + (copies - i) * 12}
          label={`Copy ${i + 1}`}
          className="opacity-50"
          style={{ background: color }}
        />
      ))}
      <CanvasObject
        {...rect}
        label="Shape"
        selected
        locked={locked}
        onMove={(x, y) => setRect((old) => ({ ...old, x, y }))}
        style={{ background: color }}
      />
      <SelectionToolbar
        rect={rect}
        colors={colors}
        color={color}
        onColorChange={setColor}
        actions={[
          [
            { label: "Duplicate", icon: <Copy />, keys: "mod+d", onSelect: () => setCopies((old) => Math.min(4, old + 1)) },
            { label: locked ? "Unlock" : "Lock", icon: locked ? <LockOpen /> : <LockKeyhole />, pressed: locked, onSelect: () => setLocked(!locked) },
          ],
          [{ label: "Delete copies", icon: <Trash2 />, danger: true, onSelect: () => setCopies(0) }],
        ]}
      />
    </div>
  )
}
