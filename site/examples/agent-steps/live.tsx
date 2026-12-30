import * as React from "react"

import { AgentSteps } from "@/components/swank/agent-steps"
import { SwankButton } from "@/components/swank/button"

const steps = [{ label: "Read your message" }, { label: "Checked the calendar", sources: ["Team calendar", "Holidays"] }, { label: "Wrote a draft" }]

export default function Example() {
  const [completed, setCompleted] = React.useState(steps.length)
  React.useEffect(() => {
    if (completed >= steps.length) return
    const timer = setTimeout(() => setCompleted(completed + 1), 1200)
    return () => clearTimeout(timer)
  }, [completed])
  return (
    <div className="flex min-h-44 w-full max-w-sm flex-col items-start justify-between gap-4">
      <AgentSteps steps={steps} completed={completed} summary="Worked for 4s" />
      <SwankButton size="sm" onClick={() => setCompleted(0)}>Run again</SwankButton>
    </div>
  )
}
