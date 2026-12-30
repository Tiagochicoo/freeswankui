import * as React from "react"

import { type Tone } from "@/components/swank/badge"
import { CanvasFrame } from "@/components/swank/canvas-frame"
import { CanvasGrid } from "@/components/swank/canvas-grid"
import { StickyNote } from "@/components/swank/sticky-note"

const start = [
  { id: "now", name: "This week", x: 28, y: 52, width: 262, height: 200, tone: "blue", notes: ["Fix the import", "Write the guide"] },
  { id: "next", name: "Later", x: 316, y: 52, width: 262, height: 200, tone: "gray", notes: ["Offline mode", "Shared folders"] },
] satisfies { id: string; name: string; x: number; y: number; width: number; height: number; tone: Tone; notes: string[] }[]
export default function Demo() {
  const [frames, setFrames] = React.useState(start)
  const [selected, setSelected] = React.useState("")
  const change = (id: string, next: Partial<(typeof start)[number]>) =>
    setFrames((old) => old.map((frame) => (frame.id === id ? { ...frame, ...next } : frame)))
  return (
    <div className="relative mx-auto h-72 w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <CanvasGrid />
      {frames.map(({ notes, ...frame }) => (
        <CanvasFrame
          key={frame.id}
          {...frame}
          selected={selected === frame.id}
          onSelect={() => setSelected(frame.id)}
          onMove={(x, y) => change(frame.id, { x, y })}
          onNameChange={(name) => change(frame.id, { name })}
        >
          {notes.map((text, i) => (
            <StickyNote
              key={text}
              text={text}
              x={18 + i * 118}
              y={42}
              width={108}
              height={108}
              color={frame.tone === "blue" ? "blue" : "gray"}
              className="p-2.5"
            />
          ))}
        </CanvasFrame>
      ))}
    </div>
  )
}
