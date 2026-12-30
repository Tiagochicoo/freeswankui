import type { Doc } from "../doc-types"

export default {
  usage: `import { LoanPlanner } from "@/components/swank/loan-planner"

<LoanPlanner value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "LoanPlanner",
      props: [
        { name: "value", type: "LoanPlan", description: "The current value." },
        { name: "onValueChange", type: "(value: LoanPlan) => void", description: "Called with the new value." },
        { name: "maxPrice", type: "number", default: "1000000", description: "The highest home price on the slider." },
        { name: "startYear", type: "number", default: "new", description: "The first year of the loan." },
        { name: "currency", type: "string", default: '"USD"', description: 'The currency code, such as "EUR".' },
      ],
    },
  ],
} satisfies Doc
