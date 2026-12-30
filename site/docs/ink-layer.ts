import type { Doc } from "../doc-types"

export default {
  usage: `import { InkPath } from "@/components/swank/ink-layer"

<InkPath strokes={strokes} onStrokesChange={onStrokesChange} />`,
  api: [
    {
      component: "InkLayer",
      props: [
        { name: "strokes", type: "InkStroke[]", description: "Required." },
        { name: "onStrokesChange", type: "(strokes: InkStroke[]) => void", description: "Required." },
        { name: "tool", type: '"pen" | "highlighter" | "eraser"', description: "Leave out to show the drawing without catching the pointer." },
        { name: "color", type: "string", default: '"#3b82f6"', description: "" },
        { name: "size", type: "number", default: "5", description: "" },
        {
          name: "reach",
          type: "number",
          default: "0",
          description: "How far the drawing surface reaches past its parent on every side, for a layer inside a moving canvas.",
        },
      ],
    },
  ],
} satisfies Doc
