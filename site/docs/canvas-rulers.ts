import type { Doc } from "../doc-types"

export default {
  usage: `import { CanvasRulers } from "@/components/swank/canvas-rulers"

<CanvasRulers view={view} />`,
  api: [
    {
      component: "CanvasRulers",
      props: [
        { name: "view", type: "CanvasView", description: "Required." },
        { name: "selection", type: "CanvasRect", description: "Shaded on both rulers, with its edges written out." },
        { name: "unit", type: "string", description: "Written in the corner, such as mm." },
        { name: "pointer", type: "boolean", default: "true", description: "Marks where the pointer is on both rulers." },
      ],
    },
  ],
} satisfies Doc
