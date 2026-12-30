import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentQuestion } from "@/components/swank/agent-question"

<AgentQuestion question={question} options={options} />`,
  api: [
    {
      component: "AgentQuestion",
      props: [
        { name: "agent", type: "string", description: "" },
        { name: "question", type: "string", description: "Required." },
        { name: "options", type: "DecisionOption[]", description: "The choices to show." },
        { name: "onAnswer", type: "(answer: string) => void", description: "" },
      ],
    },
  ],
} satisfies Doc
