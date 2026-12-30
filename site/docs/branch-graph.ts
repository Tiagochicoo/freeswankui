import type { Doc } from "../doc-types"

export default {
  usage: `import { BranchGraph } from "@/components/swank/branch-graph"

<BranchGraph label={label} rows={rows} renderRow={renderRow} />`,
  api: [
    {
      component: "BranchGraph",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "rows", type: "Row[]", description: "The rows to show." },
        { name: "renderRow", type: "(row: Row) => React.ReactNode", description: "Required." },
        { name: "rowHeight", type: "number", default: "40", description: "" },
        { name: "laneWidth", type: "number", default: "18", description: "" },
        { name: "selected", type: "string", description: "The selected item." },
        { name: "onSelect", type: "(id: string) => void", description: "Called with the item the person picks." },
      ],
    },
  ],
} satisfies Doc
