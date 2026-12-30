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
      ],
    },
  ],
} satisfies Doc
