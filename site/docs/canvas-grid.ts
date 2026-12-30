import type { Doc } from "../doc-types"

export default {
  usage: `import { CanvasGrid } from "@/components/swank/canvas-grid"

<CanvasGrid />`,
  api: [
    {
      component: "CanvasGrid",
      props: [
        { name: "variant", type: '"dots" | "lines" | "crosses"', default: '"dots"', description: "" },
        { name: "gap", type: "number", default: "20", description: "The space between marks at 100%, in pixels." },
        { name: "major", type: "number", default: "5", description: "Draws every nth line stronger." },
        { name: "view", type: "CanvasView", description: "" },
      ],
    },
  ],
} satisfies Doc
