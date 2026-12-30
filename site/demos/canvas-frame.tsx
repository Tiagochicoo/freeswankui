import * as React from "react"

import { type Tone } from "@/components/swank/badge"
import { CanvasFrame } from "@/components/swank/canvas-frame"
import { CanvasGrid } from "@/components/swank/canvas-grid"

import { AppScreen, Scene, sheet } from "../canvas-art"

const start = [
  { id: "find", name: "Find a hut", x: 24, y: 48, width: 304, height: 288, tone: "gray", screens: ["browse", "search"] },
  { id: "book", name: "Book it", x: 348, y: 48, width: 304, height: 288, tone: "blue", screens: ["hut", "booked"] },
] satisfies { id: string; name: string; x: number; y: number; width: number; height: number; tone: Tone; screens: string[] }[]
export default function Demo() {
  const [frames, setFrames] = React.useState(start)
  const [selected, setSelected] = React.useState("book")
  const change = (id: string, next: Partial<(typeof start)[number]>) =>
    setFrames((old) => old.map((frame) => (frame.id === id ? { ...frame, ...next } : frame)))
  return (
    <Scene crop={{ x: 336, width: 330 }}>
      {(zoom) => (
        <>
          <CanvasGrid />
          {frames.map(({ screens, ...frame }) => (
            <CanvasFrame
              key={frame.id}
              {...frame}
              zoom={zoom}
              selected={selected === frame.id}
              onSelect={() => setSelected(frame.id)}
              onMove={(x, y) => change(frame.id, { x, y })}
              onNameChange={(name) => change(frame.id, { name })}
            >
              {screens.map((step, i) => (
                <div
                  key={step}
                  className={`absolute top-4 h-64 w-32 overflow-hidden rounded-2xl ${sheet}`}
                  style={{ left: 16 + i * 144 }}
                >
                  <AppScreen step={step as "hut"} />
                </div>
              ))}
            </CanvasFrame>
          ))}
        </>
      )}
    </Scene>
  )
}
