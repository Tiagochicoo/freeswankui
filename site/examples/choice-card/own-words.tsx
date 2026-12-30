import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { ChoiceCard } from "@/components/swank/choice-card"

export default function Example() {
  const [answer, setAnswer] = React.useState<string>()
  if (answer) {
    return <div className="flex items-center gap-3 text-sm">{answer}<SwankButton size="sm" onClick={() => setAnswer(undefined)}>Ask again</SwankButton></div>
  }
  return (
    <ChoiceCard
      className="w-full max-w-md"
      question="Which day works for the review?"
      choices={[{ value: "tue", label: "Tuesday" }, { value: "thu", label: "Thursday" }]}
      allowOther
      otherPlaceholder="Another day"
      onSkip={() => setAnswer("You will answer later.")}
      onSubmit={(choice) => setAnswer(`You picked ${choice.label}.`)}
    />
  )
}
