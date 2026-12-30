import * as React from "react"

import { AlignmentGuides, type Guide, snapRect } from "@/components/swank/alignment-guides"
import { CanvasObject } from "@/components/swank/canvas-object"

import { Photo, Scene, sheet } from "../canvas-art"

const start = [
  { id: "title", label: "Headline", x: 84, y: 44, width: 300, height: 68 },
  { id: "left", label: "Lake photo", x: 84, y: 138, width: 144, height: 112 },
  { id: "right", label: "Fields photo", x: 444, y: 138, width: 144, height: 112 },
  { id: "text", label: "Text", x: 84, y: 272, width: 300, height: 44 },
  { id: "middle", label: "Pines photo", x: 264, y: 138, width: 144, height: 112 },
]
export default function Demo() {
  const [items, setItems] = React.useState(start)
  const [guides, setGuides] = React.useState<Guide[]>(() => snapRect(start[4], start.slice(0, 4)).guides)
  return (
    <Scene>
      {(zoom) => (
        <>
          <div className={`absolute inset-x-12 top-5 bottom-5 rounded-[3px] bg-[#fbfaf7] ${sheet}`} />
          {items.map((item) => (
            <CanvasObject
              key={item.id}
              {...item}
              onMove={(x, y) => {
                const snap = snapRect(
                  { ...item, x, y },
                  items.filter((other) => other.id !== item.id)
                )
                setGuides(snap.guides)
                setItems((old) => old.map((other) => (other.id === item.id ? { ...item, x: snap.x, y: snap.y } : other)))
              }}
              onMoveEnd={() => setGuides([])}
              className="rounded-[3px] text-neutral-900"
            >
              {item.id === "title" ? (
                <p className="font-serif text-[34px] leading-[34px] tracking-[-0.03em]">Three days, one lake and no signal</p>
              ) : item.id === "text" ? (
                <p className="text-[11px] leading-[14.5px] text-neutral-700">
                  We packed for rain and got none. The path follows the water for nine miles, then climbs through pines to a barn where the owner
                  sells apples from a tin box by the gate.
                </p>
              ) : (
                <Photo name={item.id === "left" ? "lake" : item.id === "right" ? "fields" : "pines"} className="rounded-[2px]" />
              )}
            </CanvasObject>
          ))}
          <AlignmentGuides guides={guides} zoom={zoom} />
        </>
      )}
    </Scene>
  )
}
