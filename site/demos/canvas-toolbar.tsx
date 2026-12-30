import * as React from "react"
import { Circle, Diamond, Hand, MessageCircle, MousePointer2, NotebookPen, Pencil, Redo2, Square, Type, Undo2 } from "lucide-react"

import { CanvasToolbar } from "@/components/swank/canvas-toolbar"
import { IconButton } from "@/components/swank/icon-button"

const tools = [
  { id: "select", label: "Select", icon: <MousePointer2 />, keys: "v" },
  { id: "hand", label: "Move around", icon: <Hand />, keys: "h" },
  "line" as const,
  {
    label: "Shapes",
    tools: [
      { id: "box", label: "Rectangle", icon: <Square />, keys: "r" },
      { id: "circle", label: "Ellipse", icon: <Circle />, keys: "o" },
      { id: "diamond", label: "Diamond", icon: <Diamond />, keys: "d" },
    ],
  },
  { id: "note", label: "Sticky note", icon: <NotebookPen />, keys: "n" },
  { id: "pen", label: "Pen", icon: <Pencil />, keys: "p" },
  { id: "text", label: "Text", icon: <Type />, keys: "t" },
  { id: "comment", label: "Comment", icon: <MessageCircle />, keys: "c" },
]
export default function Demo() {
  const [tool, setTool] = React.useState("select")
  return (
    <CanvasToolbar tools={tools} value={tool} onValueChange={setTool} shortcuts>
      <IconButton label="Undo" keys="mod+z">
        <Undo2 />
      </IconButton>
      <IconButton label="Redo" keys="shift+mod+z">
        <Redo2 />
      </IconButton>
    </CanvasToolbar>
  )
}
