import { AgentTaskCard } from "@/components/swank/agent-task-card"

export default function Demo() {
  return (
    <AgentTaskCard
      className="max-w-md"
      title="Answer the weekend mail"
      subtasks={[
        { label: "Sort 48 messages", agent: "Baton", state: "done", seconds: 12 },
        { label: "Look up 9 orders", agent: "Finch", state: "done", seconds: 40, tries: 2 },
        { label: "Draft the replies", agent: "Nib", state: "running", seconds: 63 },
        { label: "Check the tone", agent: "Tally", state: "waiting" },
      ]}
    />
  )
}
