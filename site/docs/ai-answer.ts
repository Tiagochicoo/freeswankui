import type { Doc } from "../doc-types"

export default {
  usage: `import { AIAnswer } from "@/components/swank/ai-answer"

<AIAnswer sources={sources} />`,
  api: [
    {
      component: "AIAnswer",
      props: [
        { name: "question", type: "string", description: "" },
        { name: "sources", type: "AnswerSource[]", description: "Mark citations with [1], [2] and so on." },
        { name: "followUps", type: "string[]", description: "" },
        { name: "onAsk", type: "(question: string) => void", description: "" },
      ],
    },
  ],
} satisfies Doc
