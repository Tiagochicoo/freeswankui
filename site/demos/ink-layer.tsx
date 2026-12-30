import * as React from "react"
import { Eraser, Highlighter, Pencil } from "lucide-react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasToolbar } from "@/components/swank/canvas-toolbar"
import { InkLayer, type InkStroke } from "@/components/swank/ink-layer"

import { Photo, Scene, sheet } from "../canvas-art"

/** A smooth line through a few spots, a little thinner at the ends. */
function trace(spots: number[][], pressure = 0.75): InkStroke["points"] {
  return spots.slice(0, -1).flatMap(([x, y], i) => {
    const [before, next, after] = [spots[i - 1] ?? [x, y], spots[i + 1], spots[i + 2] ?? spots[i + 1]]
    return Array.from({ length: 10 }, (_, step): [number, number, number] => {
      const t = step / 9
      const curve = (p: number, q: number, r: number, s: number) =>
        0.5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * t * t + (3 * q - p - 3 * r + s) * t * t * t)
      return [curve(before[0], x, next[0], after[0]), curve(before[1], y, next[1], after[1]), pressure + 0.18 * Math.sin(i * 1.7 + t * 2)]
    })
  })
}
const ring = trace(
  Array.from({ length: 17 }, (_, i) => {
    const turn = -2.2 + (i / 14) * Math.PI * 2
    return [222 + Math.cos(turn) * (66 + i * 0.7), 118 + Math.sin(turn) * (50 + i * 0.6)]
  })
)
const start: InkStroke[] = [
  { id: "mark", kind: "highlighter", color: "#facc15", size: 5, points: trace([[432, 128], [510, 126], [604, 128]]) },
  { id: "ring", kind: "pen", color: "#f43f5e", size: 6, points: ring },
  { id: "arrow", kind: "pen", color: "#f43f5e", size: 5, points: trace([[428, 214], [392, 222], [344, 206], [306, 172]]) },
  { id: "head", kind: "pen", color: "#f43f5e", size: 5, points: trace([[330, 170], [312, 168], [304, 168], [306, 180], [310, 196]], 0.7) },
  { id: "cut", kind: "pen", color: "#3b82f6", size: 4, points: trace([[96, 46], [98, 130], [95, 236]]) },
  { id: "under", kind: "pen", color: "#3b82f6", size: 4, points: trace([[434, 90], [480, 85], [530, 91], [588, 84]]) },
]
const colors = [
  { name: "Blue", value: "#3b82f6" },
  { name: "Red", value: "#f43f5e" },
  { name: "Green", value: "#10b981" },
  { name: "Yellow", value: "#facc15" },
]
export default function Demo() {
  const [strokes, setStrokes] = React.useState(start)
  const [tool, setTool] = React.useState("pen")
  const [color, setColor] = React.useState(colors[1].value)
  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <Scene>
        <CanvasGrid />
        <div className={`absolute top-7 left-9 h-[236px] w-[356px] rounded-[3px] p-2.5 ${sheet}`}>
          <Photo name="canyon" className="rounded-[1px]" />
        </div>
        <div className="absolute top-14 left-[434px] w-[204px] text-[13px] leading-5">
          <p className="text-lg font-semibold tracking-[-0.02em]">Cover, round two</p>
          <p className="mt-3 text-muted-foreground">Crop tighter on the left. The bright wall has to be the first thing you see.</p>
        </div>
        <InkLayer strokes={strokes} onStrokesChange={setStrokes} tool={tool as "pen" | "highlighter" | "eraser"} color={color} size={6} />
      </Scene>
      <CanvasToolbar
        className="mx-auto mt-3 sm:absolute sm:bottom-3 sm:left-1/2 sm:mt-0 sm:-translate-x-1/2"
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
            key={one.value}
            type="button"
            aria-label={one.name}
            aria-pressed={one.value === color}
            onClick={() => setColor(one.value)}
            className="flex size-8 items-center justify-center rounded-lg outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              className={`size-4 rounded-full ${one.value === color ? "outline-2 outline-offset-2 outline-foreground" : ""}`}
              style={{ background: one.value }}
            />
          </button>
        ))}
      </CanvasToolbar>
    </div>
  )
}
