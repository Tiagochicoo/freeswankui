import type { Doc } from "../doc-types"

export default {
  usage: `import { DepartureBoard } from "@/components/swank/departure-board"

<DepartureBoard rows={rows} />`,
  api: [
    {
      component: "DepartureBoard",
      props: [
        { name: "rows", type: "DepartureRow[]", description: "The rows to show." },
        { name: "title", type: "string", default: '"Departures"', description: "The heading." },
        {
          name: "widths",
          type: "{ time: number; to: number; number: number; gate: number; status: number }",
          description: "Letters of room in each column. Longer texts are cut off.",
        },
        { name: "gateLabel", type: "string", default: '"Gate"', description: "What the gate column is called." },
      ],
    },
  ],
} satisfies Doc
