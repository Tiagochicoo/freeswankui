import * as React from "react"

import { EditablePlan, type PlanStep } from "@/components/swank/editable-plan"

export default function Demo() {
  const [steps, setSteps] = React.useState<PlanStep[]>([
    { id: "1", label: "Collect late orders" },
    { id: "2", label: "Ask the carrier where they are" },
    { id: "3", label: "Write to each customer" },
    { id: "4", label: "Add a note to every order" },
  ])
  const [running, setRunning] = React.useState(false)
  const [failed, setFailed] = React.useState(false)
  const at = steps.findIndex((step) => step.state === "running")
  React.useEffect(() => {
    if (at < 0) return
    const timer = setTimeout(() => {
      if (at === 1 && !failed) {
        setFailed(true)
        setSteps(steps.map((step, i) => (i === at ? { ...step, state: "failed" } : step)))
      } else
        setSteps(steps.map((step, i) => (i === at ? { ...step, state: "done", seconds: 2 } : i === at + 1 ? { ...step, state: "running" } : step)))
    }, 2000)
    return () => clearTimeout(timer)
  }, [steps, at, failed])
  return (
    <EditablePlan
      className="max-w-md"
      steps={steps}
      onStepsChange={setSteps}
      running={running}
      onRun={() => {
        setRunning(true)
        setSteps(steps.map((step, i) => ({ ...step, state: i ? "waiting" : "running" })))
      }}
      onRetry={(id) => setSteps(steps.map((step) => (step.id === id ? { ...step, state: "running" } : step)))}
    />
  )
}
