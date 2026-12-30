import type { Doc } from "../doc-types"

export default {
  usage: `import { Sankey } from "@/components/swank/sankey"

<Sankey label={label} nodes={nodes} links={links} />`,
  api: [
    {
      component: "Sankey",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "nodes", type: "SankeyNode[]", description: "The boxes to draw." },
        { name: "links", type: "SankeyLink[]", description: "The links between items." },
        { name: "height", type: "number", default: "260", description: "" },
        { name: "format", type: "(value: number) => string", description: "Turns a number into its label." },
      ],
    },
  ],
} satisfies Doc
