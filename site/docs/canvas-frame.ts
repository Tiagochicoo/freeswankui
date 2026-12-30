import type { Doc } from "../doc-types"

export default {
  usage: `import { CanvasFrame } from "@/components/swank/canvas-frame"

<CanvasFrame name={name} x={x} y={y} width={width} height={height} />`,
  api: [
    {
      component: "CanvasFrame",
      props: [
        { name: "name", type: "string", description: "The name to show." },
        { name: "onNameChange", type: "(name: string) => void", description: "Leave out for a name that can't be changed." },
        { name: "x", type: "number", description: "Required." },
        { name: "y", type: "number", description: "Required." },
        { name: "width", type: "number", description: "Required." },
        { name: "height", type: "number", description: "Required." },
        { name: "onMove", type: "(x: number, y: number) => void", description: "" },
        { name: "selected", type: "boolean", description: "The selected item." },
        { name: "onSelect", type: "(add: boolean) => void", description: "Called with the item the person picks." },
        { name: "tone", type: "Tone", default: '"gray"', description: "The color." },
        { name: "zoom", type: "number", default: "1", description: "The zoom of the canvas around it. Keeps the name at one size." },
        { name: "children", type: "React.ReactNode", description: "Placed inside the frame, from its top left corner." },
      ],
    },
  ],
  keyboard: [
    { keys: "F2", action: "Rename the frame" },
    { keys: "Arrow keys", action: "Move the frame" },
  ],
} satisfies Doc
