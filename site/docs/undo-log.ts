import type { Doc } from "../doc-types"

export default {
  usage: `import { UndoLog } from "@/components/swank/undo-log"

<UndoLog
  entries={[
    { id: "1", time: "9:02", text: "Created the customer", system: "Customers" },
    { id: "2", time: "9:03", text: "Opened order 4822", system: "Orders", needs: ["1"] },
    { id: "3", time: "9:12", text: "Emailed 41 customers", system: "Mail", final: true },
  ]}
  onUndo={(ids) => revert(ids)}
/>`,
  api: [
    {
      component: "UndoLog",
      props: [
        { name: "entries", type: "LedgerEntry[]", description: "What the agent changed, oldest first. Pointing at Undo marks everything that would go with it." },
        { name: "onUndo", type: "(ids: string[]) => void", description: "Runs with the ids that were taken back: the one pressed and all that build on it." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "LedgerEntry",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "text", type: "string", description: "What was changed." },
        { name: "system", type: "string", description: "Where it was changed." },
        { name: "time", type: "string", description: "When it happened." },
        { name: "needs", type: "string[]", description: "Ids of earlier entries it builds on. Undoing one of those takes this one back too. Optional." },
        { name: "final", type: "boolean", description: "It cannot be taken back, such as a sent email. Whatever it builds on is locked as well. Optional." },
      ],
    },
  ],
} satisfies Doc
