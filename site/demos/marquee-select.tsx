import * as React from "react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasObject } from "@/components/swank/canvas-object"
import { MarqueeSelect } from "@/components/swank/marquee-select"
import { boundsOf, SelectionBox } from "@/components/swank/selection-box"

import { type PhotoName, Scene, Shot } from "../canvas-art"

const shots: { photo: PhotoName; text: string; crop?: string }[] = [
  { photo: "winter", text: "Wide, first light" },
  { photo: "pines", text: "Fog lifts slowly" },
  { photo: "lake", text: "She finds the boat" },
  { photo: "lake", text: "Close on the oars", crop: "scale(2.2) translate(8%, -16%)" },
  { photo: "canyon", text: "The river narrows" },
  { photo: "dunes", text: "Out into the open" },
  { photo: "violet", text: "Camp before dark" },
  { photo: "bay", text: "Lights on the shore" },
]
const start = shots.map((shot, i) => ({ ...shot, id: String(i + 1), x: 30 + (i % 4) * 156, y: 32 + Math.floor(i / 4) * 164, width: 142, height: 122 }))
export default function Demo() {
  const [items, setItems] = React.useState(start)
  const [selected, setSelected] = React.useState(["2", "3"])
  const bounds = boundsOf(items.filter((item) => selected.includes(item.id)))
  const move = (id: string, x: number, y: number) =>
    setItems((old) => {
      const from = old.find((item) => item.id === id)!
      return old.map((item) => (selected.includes(item.id) || item.id === id ? { ...item, x: item.x + x - from.x, y: item.y + y - from.y } : item))
    })
  return (
    <Scene crop={{ x: 20, width: 472 }}>
      {(zoom) => (
        <>
          <CanvasGrid />
          <MarqueeSelect label="Storyboard" items={items} selected={selected} onSelectedChange={setSelected}>
            {items.map((item, i) => (
              <CanvasObject
                key={item.id}
                x={item.x}
                y={item.y}
                width={item.width}
                height={item.height}
                label={`Shot ${i + 1}, ${item.text}`}
                selected={selected.includes(item.id)}
                onSelect={(add) =>
                  setSelected((old) => (add ? (old.includes(item.id) ? old.filter((id) => id !== item.id) : [...old, item.id]) : [item.id]))
                }
                onMove={(x, y) => move(item.id, x, y)}
                className="rounded-[6px]"
              >
                <Shot number={i + 1} photo={item.photo} text={item.text} crop={item.crop} />
              </CanvasObject>
            ))}
            {bounds && selected.length > 1 && (
              <SelectionBox
                zoom={zoom}
                rect={{ x: bounds.x - 6, y: bounds.y - 6, width: bounds.width + 12, height: bounds.height + 12 }}
                label={`${selected.length} selected`}
              />
            )}
          </MarqueeSelect>
        </>
      )}
    </Scene>
  )
}
