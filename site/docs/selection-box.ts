import type { Doc } from "../doc-types"

export default {
  usage: `import { SelectionBox } from "@/components/swank/selection-box"

<SelectionBox rect={rect} />`,
  api: [
    {
      component: "SelectionBox",
      props: [
        { name: "rect", type: "CanvasRect", description: "Required." },
        { name: "onResize", type: "(rect: CanvasRect) => void", description: "Leave out for a plain outline." },
        { name: "angle", type: "number", default: "0", description: "Degrees." },
        { name: "onRotate", type: "(angle: number) => void", description: "Adds a handle for turning. Shift snaps to 15 degrees." },
        { name: "zoom", type: "number", default: "1", description: "The zoom of the canvas around it. Keeps the handles at one size." },
        { name: "minSize", type: "number", default: "16", description: "" },
        { name: "label", type: "React.ReactNode", description: "Replaces the width and height under the box." },
        { name: "hideLabel", type: "boolean", description: "Leaves the label out." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow keys", action: "Resize or turn from the focused handle" },
    { keys: "Shift while dragging a corner", action: "Keep the shape" },
    { keys: "Alt while dragging", action: "Resize from the middle" },
    { keys: "Shift while turning", action: "Snap to 15 degrees" },
  ],
} satisfies Doc
