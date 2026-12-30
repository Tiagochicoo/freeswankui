import { AgentSteps } from "@/components/swank/agent-steps"

export default function Demo() {
  return (
    <AgentSteps
      className="w-full max-w-sm"
      summary="Worked for 12s"
      completed={2}
      steps={[
        { label: "Read the brief", detail: "3 pages, last edited yesterday" },
        { label: "Searched the docs", sources: ["Guide", "Changelog", "Release notes", "Forum", "FAQ", "Roadmap"] },
        { label: "Writing a draft" },
      ]}
    />
  )
}
