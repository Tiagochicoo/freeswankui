import type { Doc } from "../doc-types"

export default {
  usage: `import { BudgetPots } from "@/components/swank/budget-pots"

<BudgetPots pots={pots} onPotsChange={onPotsChange} />`,
  api: [
    {
      component: "BudgetPots",
      props: [
        { name: "pots", type: "BudgetPot[]", description: "Required." },
        { name: "onPotsChange", type: "(pots: BudgetPot[]) => void", description: "Called with the new budgets after money was moved." },
        { name: "month", type: "number", description: "How much of the month has passed, from 0 to 1. Draws a mark to compare with." },
        { name: "formatPrice", type: "(amount: number) => string", description: "" },
      ],
    },
  ],
} satisfies Doc
