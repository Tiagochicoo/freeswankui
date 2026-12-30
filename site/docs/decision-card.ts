import type { Doc } from "../doc-types"

export default {
  usage: `import { DecisionCard } from "@/components/swank/decision-card"

<DecisionCard question={question} options={options} />`,
  api: [
    {
      component: "DecisionCard",
      props: [
        { name: "agent", type: "string", description: "" },
        { name: "question", type: "string", description: "Required." },
        { name: "options", type: "DecisionOption[]", description: "The choices to show." },
        { name: "onAnswer", type: "(answer: string) => void", description: "" },
      ],
    },
  ],
} satisfies Doc
