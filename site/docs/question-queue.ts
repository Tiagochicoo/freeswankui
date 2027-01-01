import type { Doc } from "../doc-types"

export default {
  usage: `import { QuestionQueue } from "@/components/swank/question-queue"

<QuestionQueue questions={questions} />`,
  api: [
    {
      component: "QuestionQueue",
      props: [
        { name: "questions", type: "QueuedQuestion[]", description: "Required." },
        { name: "title", type: "string", default: '"Open questions"', description: "The heading." },
        { name: "onAdd", type: "(ask: string) => void", description: "Adds a field for one more question." },
        { name: "onRetry", type: "(id: string) => void", description: "Adds a button to questions that are stuck." },
      ],
    },
  ],
} satisfies Doc
