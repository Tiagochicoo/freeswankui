import type { Doc } from "../doc-types"

export default {
  usage: `import { CanvasObject } from "@/components/swank/canvas-object"

<CanvasObject label={label} x={x} y={y} />`,
  api: [
    {
      component: "CanvasObject",
      props: [
        { name: "label", type: "string", description: "The name for screen readers." },
        { name: "x", type: "number", description: "Required." },
        { name: "y", type: "number", description: "Required." },
        { name: "width", type: "number", description: "" },
        { name: "height", type: "number", description: "" },
        { name: "tilt", type: "number", default: "0", description: "Degrees to turn it." },
        { name: "selected", type: "boolean", description: "The selected item." },
        { name: "onSelect", type: "(add: boolean) => void", description: "Called on press and on focus. `add` is true while Shift is held." },
        {
          name: "onMove",
          type: "(x: number, y: number) => void",
          description: "Called with the new position while dragging, and for the arrow keys.",
        },
        { name: "onMoveEnd", type: "() => void", description: "Called once a drag ends." },
        { name: "locked", type: "boolean", description: "Keeps it in place." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow keys", action: "Move it by one pixel" },
    { keys: "Shift + Arrow keys", action: "Move it by ten pixels" },
  ],
} satisfies Doc
