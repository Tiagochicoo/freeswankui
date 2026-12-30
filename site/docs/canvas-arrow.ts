import type { Doc } from "../doc-types"

export default {
  usage: `import { CanvasArrow } from "@/components/swank/canvas-arrow"

<CanvasArrow from={from} to={to} />`,
  api: [
    {
      component: "CanvasArrow",
      props: [
        { name: "from", type: "End", description: "A box, or just a point." },
        { name: "to", type: "End", description: "Required." },
        { name: "shape", type: '"curved" | "straight" | "stepped"', default: '"curved"', description: "" },
        { name: "heads", type: '"end" | "both" | "none"', default: '"end"', description: "Which ends get an arrowhead." },
        { name: "tone", type: "Tone", description: "The color." },
        { name: "dashed", type: "boolean", description: "" },
        { name: "label", type: "React.ReactNode", description: "The accessible name, shown when the component has a visible label." },
        { name: "gap", type: "number", default: "6", description: "The space left between the arrow and the box." },
      ],
    },
  ],
} satisfies Doc
