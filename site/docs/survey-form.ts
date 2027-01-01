import type { Doc } from "../doc-types"

export default {
  usage: `import { SurveyForm } from "@/components/swank/survey-form"

<SurveyForm title={title} questions={questions} />`,
  api: [
    {
      component: "SurveyForm",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "questions", type: "SurveyQuestion[]", description: "Required." },
        { name: "onFinish", type: "(answers: SurveyAnswers) => void", description: "Called with the answers to the questions that were shown." },
        { name: "thanks", type: "string", default: '"Thank you. Your answers are in."', description: "Shown at the end." },
      ],
    },
  ],
} satisfies Doc
