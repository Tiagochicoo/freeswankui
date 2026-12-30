import type { Doc } from "../doc-types"

export default {
  usage: `import { ShapeInspector } from "@/components/swank/shape-inspector"

<ShapeInspector shape={shape} onShapeChange={onShapeChange} />`,
  api: [
    {
      component: "ShapeInspector",
      props: [
        { name: "title", type: "React.ReactNode", default: '"Shape"', description: "The heading." },
        { name: "shape", type: "InspectedShape", description: "Only the fields that have a value are shown." },
        { name: "onShapeChange", type: "(change: Partial<InspectedShape>) => void", description: "Required." },
        { name: "onAlign", type: "(to: AlignTo) => void", description: "Adds the row of alignment buttons." },
        { name: "children", type: "React.ReactNode", description: "The content." },
      ],
    },
  ],
} satisfies Doc
