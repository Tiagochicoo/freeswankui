import type { Doc } from "../doc-types"

export default {
  usage: `import { TablePlan } from "@/components/swank/table-plan"

<TablePlan tables={tables} onTablesChange={onTablesChange} />`,
  api: [
    {
      component: "TablePlan",
      props: [
        { name: "tables", type: "DiningTable[]", description: "Every table, with its place in the room." },
        { name: "onTablesChange", type: "(tables: DiningTable[]) => void", description: "Called when a table changes state or moves." },
        { name: "waiting", type: "WaitingParty[]", description: "Parties without a table yet, in the order they came." },
        { name: "onWaitingChange", type: "(waiting: WaitingParty[]) => void", description: "Called when a waiting party gets a table." },
        {
          name: "fixtures",
          type: "{ label: string; x: number; y: number; width: number; height: number }[]",
          description: "Drawn on the plan, such as a bar or a kitchen door. Numbers are percent of the room.",
        },
      ],
    },
  ],
} satisfies Doc
