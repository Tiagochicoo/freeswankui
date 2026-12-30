import * as React from "react"
import { Circle, Diamond, Hand, MessageCircle, MousePointer2, NotebookPen, Pencil, Redo2, Square, Type, Undo2 } from "lucide-react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasShape } from "@/components/swank/canvas-shape"
import { CanvasToolbar } from "@/components/swank/canvas-toolbar"
import { IconButton } from "@/components/swank/icon-button"
import { StickyNote } from "@/components/swank/sticky-note"

const tools = [
  { id: "select", label: "Select", icon: <MousePointer2 />, keys: "v" },
  { id: "hand", label: "Move around", icon: <Hand />, keys: "h" },
  "line" as const,
  {
    label: "Shapes",
    tools: [
      { id: "rectangle", label: "Rectangle", icon: <Square />, keys: "r" },
      { id: "ellipse", label: "Ellipse", icon: <Circle />, keys: "o" },
      { id: "diamond", label: "Diamond", icon: <Diamond />, keys: "d" },
    ],
  },
  { id: "note", label: "Sticky note", icon: <NotebookPen />, keys: "n" },
  { id: "pen", label: "Pen", icon: <Pencil />, keys: "p" },
  { id: "text", label: "Text", icon: <Type />, keys: "t" },
  { id: "comment", label: "Comment", icon: <MessageCircle />, keys: "c" },
]
type Thing = { kind: "note" | "rectangle" | "ellipse" | "diamond"; x: number; y: number; text: string }
const first: Thing[] = [
  { kind: "note", x: 40, y: 34, text: "Stall needs power by nine" },
  { kind: "rectangle", x: 182, y: 40, text: "Coffee cart" },
  { kind: "diamond", x: 312, y: 34, text: "Rain?" },
]
export default function Demo() {
  const [tool, setTool] = React.useState("rectangle")
  const [things, setThings] = React.useState(first)
  const [undone, setUndone] = React.useState<Thing[]>([])
  const kind = (["note", "rectangle", "ellipse", "diamond"] as const).find((one) => one === tool)
  return (
    <div
      className="relative h-64 w-full overflow-hidden rounded-2xl bg-muted/40 ring-1 ring-border/70"
      style={{ cursor: kind ? "crosshair" : undefined }}
      onPointerDown={(event) => {
        if (!kind || (event.target as Element).closest("button")) return
        const area = event.currentTarget.getBoundingClientRect()
        setThings([...things, { kind, x: event.clientX - area.left - 50, y: event.clientY - area.top - 40, text: "" }])
        setUndone([])
      }}
    >
      <CanvasGrid />
      <div className="pointer-events-none">
        {things.map((thing, i) =>
          thing.kind === "note" ? (
            <StickyNote key={i} x={thing.x} y={thing.y} width={108} height={100} text={thing.text} tilt={i ? 1 : -2} />
          ) : (
            <CanvasShape
              key={i}
              kind={thing.kind}
              x={thing.x}
              y={thing.y}
              width={100}
              height={thing.kind === "diamond" ? 92 : 80}
              text={thing.text}
              tone={thing.kind === "diamond" ? "amber" : "blue"}
            />
          )
        )}
      </div>
      <CanvasToolbar
        className="absolute bottom-4 left-1/2 -translate-x-1/2 max-sm:bottom-2 max-sm:origin-bottom max-sm:scale-90"
        tools={tools}
        value={tool}
        onValueChange={setTool}
        shortcuts
      >
        <IconButton
          label="Undo"
          keys="mod+z"
          disabled={!things.length}
          onClick={() => {
            setUndone([...undone, things.at(-1)!])
            setThings(things.slice(0, -1))
          }}
        >
          <Undo2 />
        </IconButton>
        <IconButton
          label="Redo"
          keys="shift+mod+z"
          disabled={!undone.length}
          onClick={() => {
            setThings([...things, undone.at(-1)!])
            setUndone(undone.slice(0, -1))
          }}
        >
          <Redo2 />
        </IconButton>
      </CanvasToolbar>
    </div>
  )
}
