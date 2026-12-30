import type { Doc } from "../doc-types"

export default {
  usage: `import { CanvasShape } from "@/components/swank/canvas-shape"

<CanvasShape kind={kind} width={width} height={height} />`,
  api: [
    {
      component: "CanvasShape",
      props: [
        { name: "kind", type: "ShapeKind", description: "Required." },
        { name: "width", type: "number", description: "Required." },
        { name: "height", type: "number", description: "Required." },
        { name: "text", type: "string", default: '""', description: "" },
        { name: "onTextChange", type: "(text: string) => void", description: "Leave out for text that can't be changed." },
        { name: "tone", type: "Tone", default: '"gray"', description: "The color." },
        { name: "dashed", type: "boolean", description: "" },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Write in the shape" },
    { keys: "Escape", action: "Stop writing" },
    { keys: "Arrow keys", action: "Move the shape" },
  ],
} satisfies Doc
