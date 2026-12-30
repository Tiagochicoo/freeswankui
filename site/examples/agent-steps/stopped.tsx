import { AgentSteps } from "@/components/swank/agent-steps"

export default function Example() {
  return <AgentSteps stopped completed={1} summary="Worked for 4s" steps={[{ label: "Read your message" }, { label: "Checking the calendar" }, { label: "Write a draft" }]} />
}
