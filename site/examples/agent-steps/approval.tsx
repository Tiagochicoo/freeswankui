import * as React from "react"

import { AgentSteps } from "@/components/swank/agent-steps"

const steps = [
  { label: "Read the request", seconds: 2 },
  { label: "Check the stock", seconds: 7, lines: ["Asked the warehouse", "Counting linen aprons"] },
  { label: "Reserve two aprons", asks: true, seconds: 14 },
  { label: "Book the courier", seconds: 3, lines: ["Asking for a Friday slot"] },
  { label: "Tell the customer", seconds: 4, lines: ["Writing the email"] },
]

export default function Example() {
  const [completed, setCompleted] = React.useState(1)
  React.useEffect(() => {
    if (steps[completed]?.asks) return
    const timer = setTimeout(() => setCompleted((completed + 1) % (steps.length + 1)), 2600)
    return () => clearTimeout(timer)
  }, [completed])
  return (
    <div className="min-h-66 w-full max-w-sm rounded-2xl bg-card p-5 shadow-xs ring-1 ring-border/70">
      <AgentSteps upcoming steps={steps} completed={completed} onApprove={() => setCompleted(completed + 1)} />
    </div>
  )
}
