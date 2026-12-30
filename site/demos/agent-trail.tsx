import * as React from "react"

import { AgentTrail } from "@/components/swank/agent-trail"

export default function Demo() {
  const steps = [
    { label: "Read the request", seconds: 2 },
    { label: "Check the stock", seconds: 7, steps: ["Asked the warehouse", "Counting linen aprons"] },
    { label: "Reserve two aprons", asks: true, seconds: 14 },
    { label: "Book the courier", seconds: 3, steps: ["Asking for a Friday slot"] },
    { label: "Tell the customer", seconds: 4, steps: ["Writing the email"] },
  ]
  const [at, setAt] = React.useState(1)
  React.useEffect(() => {
    if (at === 2) return
    const timer = setTimeout(() => setAt((at + 1) % 6), 2600)
    return () => clearTimeout(timer)
  }, [at])
  return (
    <div className="min-h-66 w-full max-w-sm rounded-2xl bg-card p-5 shadow-xs ring-1 ring-border/70">
      <AgentTrail steps={steps} at={at} onApprove={() => setAt(3)} />
    </div>
  )
}
