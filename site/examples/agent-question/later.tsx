import * as React from "react"

import { AgentQuestion } from "@/components/swank/agent-question"
import { SwankButton } from "@/components/swank/button"

export default function Example() {
  const [later, setLater] = React.useState(false)
  if (later) {
    return <div className="flex items-center gap-3 text-sm">You will answer later.<SwankButton size="sm" onClick={() => setLater(false)}>Ask again</SwankButton></div>
  }
  return (
    <AgentQuestion
      confirm
      className="w-full max-w-md"
      question="Which day works for the review?"
      options={[{ value: "tue", label: "Tuesday" }, { value: "thu", label: "Thursday" }]}
      ownPlaceholder="Another day"
      onSkip={() => setLater(true)}
    />
  )
}
