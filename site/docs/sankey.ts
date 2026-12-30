import type { Doc } from "../doc-types"

export default {
  usage: `import { Sankey } from "@/components/swank/sankey"

<Sankey label="Visits" nodes={[{ id: "a", label: "Search", column: 0 }]} links={[{ from: "a", to: "b", value: 680 }]} />`,
  api: [
    {
      component: "Sankey",
      props: [
        { name: "label", type: "string", description: "The name for screen readers." },
        { name: "nodes", type: "SankeyNode[]", description: "Each has an id, a label and a column, and can have a tone and a detail to show instead of the amount." },
        { name: "links", type: "{ from: string; to: string; value: number }[]", description: "How much goes from one box to another." },
        { name: "height", type: "number", default: "260", description: "Height in pixels. The width follows the space there is." },
        { name: "format", type: "(value: number) => string", description: "How amounts are written." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
} satisfies Doc
