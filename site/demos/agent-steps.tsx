import { AgentSteps } from "@/components/swank/agent-steps"

export default function Demo() {
  return <AgentSteps summary="Worked for 12s" completed={2} steps={[{ label: "Read the brief" }, { label: "Searched the docs", sources: ["Guide", "Changelog"] }, { label: "Writing a draft" }]} />
}
