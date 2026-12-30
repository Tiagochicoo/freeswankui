import { Brain, Check, Hand, ListChecks, Pause, Wrench } from "lucide-react"

import { AgentStateMachine } from "@/components/swank/agent-state-machine"
import { useSteps } from "@/components/swank/elapsed-time"

export default function Demo() {
  const [tick] = useSteps(100000, 1500)
  return (
    <AgentStateMachine
      className="max-w-3xl"
      current={["idle", "plan", "act", "act", "check", "done"][tick % 6]}
      states={[
        { id: "idle", label: "Waiting", x: 0, y: 70, icon: <Pause /> },
        { id: "plan", label: "Planning", x: 230, y: 70, icon: <Brain />, tone: "violet" },
        { id: "act", label: "Using tools", x: 460, y: 0, icon: <Wrench />, tone: "amber" },
        { id: "ask", label: "Asking you", x: 460, y: 150, icon: <Hand />, tone: "red" },
        { id: "check", label: "Checking", x: 690, y: 0, icon: <ListChecks />, tone: "blue" },
        { id: "done", label: "Done", x: 690, y: 150, icon: <Check />, tone: "green" },
      ]}
      changes={[
        { from: "idle", to: "plan", count: 412 },
        { from: "plan", to: "act", count: 380 },
        { from: "plan", to: "ask", count: 32 },
        { from: "act", to: "act", count: 58 },
        { from: "act", to: "check", count: 371 },
        { from: "check", to: "done", count: 366 },
        { from: "ask", to: "done", count: 29 },
      ]}
    />
  )
}
