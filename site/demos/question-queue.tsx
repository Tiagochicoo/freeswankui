import * as React from "react"

import { QuestionQueue, type QueuedQuestion } from "@/components/swank/question-queue"

const first: QueuedQuestion[] = [
  {
    id: "a",
    ask: "Which plants cope with a north window?",
    state: "done",
    sources: 6,
    answer: "Ferns, peace lilies and cast iron plants all grow well without direct sun.",
  },
  { id: "b", ask: "How often do ferns need water?", state: "working", note: "Comparing three growing guides" },
  { id: "c", ask: "Are any of them unsafe for cats?", state: "waiting" },
]

export default function Demo() {
  const [questions, setQuestions] = React.useState(first)
  return (
    <QuestionQueue
      className="max-w-sm"
      questions={questions}
      onAdd={(ask) => setQuestions([...questions, { id: String(questions.length), ask, state: "waiting" }])}
    />
  )
}
