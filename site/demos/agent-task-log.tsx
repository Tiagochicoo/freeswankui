import { AgentTaskLog } from "@/components/swank/agent-task-log"
import { useSteps } from "@/components/swank/elapsed-time"

export default function Demo() {
  const [step] = useSteps(300, 1700)
  const logs = [
    ["opened suppliers.csv", "read row 40 of 112", "called the price service", "wrote 3 notes"],
    ["loaded 12 photos", "cropped photo 4", "wrote alt text", "saved the draft"],
    ["waiting for the bank", "matched 61 payments", "flagged 2 payments", "sent the report"],
  ]
  return (
    <AgentTaskLog
      className="max-w-xs"
      title="In progress"
      tasks={[
        ["Scout", "Compare suppliers"],
        ["Quill", "Spring newsletter"],
        ["Tally", "Match payments"],
      ].map(([agent, title], i) => ({ id: agent, agent, title, working: true, log: logs[i][(step + i) % 4] }))}
    />
  )
}
