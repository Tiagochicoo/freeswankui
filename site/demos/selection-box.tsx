import * as React from "react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasObject } from "@/components/swank/canvas-object"
import { SelectionBox } from "@/components/swank/selection-box"

import { Photo, type PhotoName, Scene, sheet } from "../canvas-art"

const start: Record<string, { x: number; y: number; width: number; height: number; angle: number; photo: PhotoName; label: string }> = {
  left: { x: 70, y: 96, width: 176, height: 206, angle: 4, photo: "winter", label: "Winter print" },
  right: { x: 440, y: 62, width: 170, height: 200, angle: 5, photo: "bay", label: "Bay print" },
  top: { x: 224, y: 78, width: 236, height: 186, angle: -6, photo: "canyon", label: "Canyon print" },
}
export default function Demo() {
  const [prints, setPrints] = React.useState(start)
  const [selected, setSelected] = React.useState("top")
  const change = (id: string, next: object) => setPrints((old) => ({ ...old, [id]: { ...old[id], ...next } }))
  const { angle, x, y, width, height } = prints[selected]
  return (
    <Scene crop={{ x: 160, width: 360 }}>
      {(zoom) => (
        <>
          <CanvasGrid />
          {Object.entries(prints).map(([id, print]) => (
            <CanvasObject
              key={id}
              x={print.x}
              y={print.y}
              width={print.width}
              height={print.height}
              label={print.label}
              tilt={print.angle}
              onSelect={() => setSelected(id)}
              onMove={(x, y) => change(id, { x, y })}
              className={`rounded-[2px] p-2.5 ${sheet}`}
            >
              <Photo name={print.photo} className="rounded-[1px]" />
            </CanvasObject>
          ))}
          <SelectionBox
            key={selected}
            rect={{ x, y, width, height }}
            onResize={(rect) => change(selected, rect)}
            angle={angle}
            onRotate={(angle) => change(selected, { angle })}
            minSize={48}
            zoom={zoom}
          />
        </>
      )}
    </Scene>
  )
}
