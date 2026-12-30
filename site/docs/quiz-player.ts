import type { Doc } from "../doc-types"

export default {
  usage: `import { QuizPlayer } from "@/components/swank/quiz-player"

<QuizPlayer title={title} questions={questions} />`,
  api: [
    {
      component: "QuizPlayer",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "questions", type: "QuizQuestion[]", description: "Asked in this order. Each is a choice, a blank or a list to put in order." },
        { name: "onFinish", type: "(results: QuizResult[]) => void", description: "Called with the result of every question when the quiz ends." },
      ],
    },
  ],
} satisfies Doc
