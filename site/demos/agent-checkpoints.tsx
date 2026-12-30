import * as React from "react"

import { AgentCheckpoints, type Checkpoint } from "@/components/swank/agent-checkpoints"

export default function Demo() {
  const [points, setPoints] = React.useState<Checkpoint[]>([
    { id: "1", label: "Read the brief", time: "9:00" },
    { id: "2", label: "Sketch three layouts", time: "9:04", parent: "1" },
    { id: "3", label: "Build the first layout", time: "9:11", parent: "2" },
    { id: "4", label: "Tests failed", time: "9:15", parent: "3" },
    { id: "5", label: "Build the second layout", time: "9:18", parent: "2" },
  ])
  const [active, setActive] = React.useState("5")
  return (
    <AgentCheckpoints
      className="w-full max-w-md"
      checkpoints={points}
      active={active}
      onRewind={(parent) => {
        const id = crypto.randomUUID()
        setPoints([...points, { id, label: "New attempt", time: "9:20", parent }])
        setActive(id)
      }}
    />
  )
}
