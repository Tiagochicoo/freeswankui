import * as React from "react"
import { Eraser, Highlighter, Pencil } from "lucide-react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasToolbar } from "@/components/swank/canvas-toolbar"
import { InkLayer, type InkStroke } from "@/components/swank/ink-layer"

const wave = (x: number, y: number, wide: number, tall: number, turns: number): InkStroke["points"] =>
  Array.from({ length: 90 }, (_, i) => {
    const t = i / 89
    return [x + wide * t, y + Math.sin(t * Math.PI * 2 * turns) * tall * (1 - t * 0.4), 0.35 + 0.6 * Math.abs(Math.sin(t * Math.PI * turns * 2))]
  })
const loop: InkStroke["points"] = Array.from({ length: 70 }, (_, i) => [
  470 + Math.cos(i / 10.5 - 2) * (66 + i / 14),
  122 + Math.sin(i / 10.5 - 2) * (44 + i / 18),
  0.4 + 0.5 * Math.sin((i / 69) * Math.PI),
])
const start: InkStroke[] = [
  { id: "a", kind: "highlighter", color: "#facc15", size: 6, points: wave(60, 190, 330, 3, 1) },
  { id: "b", kind: "pen", color: "#3b82f6", size: 7, points: wave(60, 120, 320, 34, 4) },
  { id: "c", kind: "pen", color: "#f43f5e", size: 6, points: loop },
]
const colors = ["#3b82f6", "#f43f5e", "#10b981", "#facc15"]
export default function Demo() {
  const [strokes, setStrokes] = React.useState(start)
  const [tool, setTool] = React.useState("pen")
  const [color, setColor] = React.useState(colors[0])
  return (
    <div className="relative mx-auto h-80 w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <CanvasGrid />
      <InkLayer strokes={strokes} onStrokesChange={setStrokes} tool={tool as "pen" | "highlighter" | "eraser"} color={color} size={6} />
      <CanvasToolbar
        className="absolute bottom-3 left-1/2 -translate-x-1/2"
        tools={[
          { id: "pen", label: "Pen", icon: <Pencil /> },
          { id: "highlighter", label: "Highlighter", icon: <Highlighter /> },
          { id: "eraser", label: "Eraser", icon: <Eraser /> },
        ]}
        value={tool}
        onValueChange={setTool}
      >
        {colors.map((one) => (
          <button
            key={one}
            type="button"
            aria-label={`Color ${one}`}
            aria-pressed={one === color}
            onClick={() => setColor(one)}
            className="flex size-7 items-center justify-center rounded-lg outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              className={`size-4 rounded-full ${one === color ? "outline-2 outline-offset-2 outline-foreground" : ""}`}
              style={{ background: one }}
            />
          </button>
        ))}
      </CanvasToolbar>
    </div>
  )
}
