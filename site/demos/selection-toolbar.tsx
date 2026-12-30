import * as React from "react"
import { Copy, LockKeyhole, LockOpen, RotateCw, Trash2 } from "lucide-react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasObject } from "@/components/swank/canvas-object"
import { SelectionToolbar } from "@/components/swank/selection-toolbar"

import { Furniture, Scene, Walls } from "../canvas-art"

type Thing = {
  id: string
  label: string
  kind: React.ComponentProps<typeof Furniture>["kind"]
  x: number
  y: number
  width: number
  height: number
  color: string
  turn?: number
  locked?: boolean
}
const colors = [
  { name: "Sage", value: "#7d9a8c" },
  { name: "Clay", value: "#c07a55" },
  { name: "Slate", value: "#6d7f96" },
  { name: "Oat", value: "#cdbb9f" },
]
const start: Thing[] = [
  { id: "rug", label: "Rug", kind: "rug", x: 214, y: 186, width: 204, height: 124, color: "#d9d2c3" },
  { id: "sofa", label: "Sofa", kind: "sofa", x: 222, y: 118, width: 188, height: 82, color: "#c07a55" },
  { id: "table", label: "Table", kind: "table", x: 270, y: 224, width: 92, height: 54, color: "#c79f70" },
  { id: "chair", label: "Armchair", kind: "chair", x: 486, y: 214, width: 62, height: 62, color: "#6d7f96", turn: 78 },
  { id: "plant", label: "Plant", kind: "plant", x: 498, y: 46, width: 56, height: 56, color: "#5a9b64" },
  { id: "desk", label: "Desk", kind: "desk", x: 122, y: 236, width: 100, height: 48, color: "#b98d5e", turn: 90 },
]
export default function Demo() {
  const [things, setThings] = React.useState(start)
  const [selected, setSelected] = React.useState<string | undefined>("sofa")
  const current = things.find((thing) => thing.id === selected)
  const change = (id: string, next: Partial<Thing>) => setThings((old) => old.map((thing) => (thing.id === id ? { ...thing, ...next } : thing)))
  return (
    <Scene crop={{ x: 132, width: 400 }}>
      {(zoom) => (
        <>
          <CanvasGrid variant="lines" />
          <div className="absolute top-7 left-24" onPointerDown={() => setSelected(undefined)}>
            <Walls width={480} height={306} />
          </div>
          {things.map((thing) => (
            <CanvasObject
              key={thing.id}
              label={thing.label}
              x={thing.x}
              y={thing.y}
              width={thing.width}
              height={thing.height}
              tilt={thing.turn}
              locked={thing.locked}
              selected={selected === thing.id}
              onSelect={() => setSelected(thing.id)}
              onMove={(x, y) => change(thing.id, { x, y })}
              className="rounded-[10px]"
            >
              <Furniture kind={thing.kind} color={thing.color} />
            </CanvasObject>
          ))}
          {current && (
            <SelectionToolbar
              key={current.id}
              rect={current}
              zoom={zoom}
              side={current.y * zoom < 57 ? "bottom" : "top"}
              colors={current.kind === "plant" ? undefined : colors}
              color={current.color}
              onColorChange={(color) => change(current.id, { color })}
              actions={[
                [
                  { label: "Turn", icon: <RotateCw />, onSelect: () => change(current.id, { turn: ((current.turn ?? 0) + 90) % 360 }) },
                  {
                    label: "Duplicate",
                    icon: <Copy />,
                    keys: "mod+d",
                    onSelect: () => {
                      const id = crypto.randomUUID()
                      setThings((old) => [...old, { ...current, id, x: current.x + 24, y: current.y + 24 }])
                      setSelected(id)
                    },
                  },
                  {
                    label: current.locked ? "Unlock" : "Lock",
                    icon: current.locked ? <LockKeyhole /> : <LockOpen />,
                    pressed: Boolean(current.locked),
                    onSelect: () => change(current.id, { locked: !current.locked }),
                  },
                ],
                [
                  {
                    label: "Delete",
                    icon: <Trash2 />,
                    danger: true,
                    onSelect: () => {
                      setThings((old) => old.filter((thing) => thing.id !== current.id))
                      setSelected(undefined)
                    },
                  },
                ],
              ]}
            />
          )}
        </>
      )}
    </Scene>
  )
}
