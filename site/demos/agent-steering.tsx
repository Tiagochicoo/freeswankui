import * as React from "react"

import { AgentSteering, type SteeringNote } from "@/components/swank/agent-steering"

export default function Demo() {
  const [steps, setSteps] = React.useState(["Read the reviews", "Group them by topic", "Write a summary", "Send it to Mina"])
  const [at, setAt] = React.useState(1)
  const [notes, setNotes] = React.useState<SteeringNote[]>([{ id: "1", text: "Skip reviews older than a year" }])
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setAt((at + 1) % 4)
      setNotes((old) => (at === 3 ? old.slice(-1) : old.map((note) => ({ ...note, taken: true }))))
    }, 4000)
    return () => clearTimeout(timer)
  }, [at])
  return (
    <AgentSteering
      className="w-full max-w-sm"
      agent="Finch"
      steps={steps}
      at={at}
      notes={notes}
      onNote={(text) => setNotes([...notes, { id: crypto.randomUUID(), text }])}
      onInterrupt={(text) => setSteps([...steps.slice(0, at), text, ...steps.slice(at + 1)])}
    />
  )
}
