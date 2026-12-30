import type { Doc } from "../doc-types"

export default {
  usage: `import { ClausePicker } from "@/components/swank/clause-picker"

<ClausePicker title={title} clauses={clauses} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "ClausePicker",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "clauses", type: "Clause[]", description: "In the order of the contract." },
        {
          name: "value",
          type: "Record<string, ClauseChoice>",
          description: "What was chosen, by clause id. Clauses that are not listed use their standard version.",
        },
        { name: "onValueChange", type: "(value: Record<string, ClauseChoice>) => void", description: "Called with the new value." },
        { name: "sides", type: "[string, string]", description: 'The names of both sides, such as ["Client", "Studio"]. The second one is you.' },
      ],
    },
  ],
} satisfies Doc
