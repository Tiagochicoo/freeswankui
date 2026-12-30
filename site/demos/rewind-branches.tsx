import * as React from "react"

import { type Checkpoint } from "@/components/swank/agent-checkpoints"
import { RewindBranches } from "@/components/swank/rewind-branches"

export default function Demo() {
  const [points, setPoints] = React.useState<Checkpoint[]>([
    { id: "1", label: "Start", time: "0:00" },
    { id: "2", label: "Read files", time: "0:12", parent: "1" },
    { id: "3", label: "Edit prices", time: "0:40", parent: "2" },
    { id: "4", label: "Tests failed", time: "1:05", parent: "3" },
    { id: "5", label: "Edit one price", time: "1:20", parent: "2" },
    { id: "6", label: "Tests passed", time: "1:48", parent: "5" },
  ])
  const [active, setActive] = React.useState("6")
  return (
    <RewindBranches
      className="max-w-3xl"
      points={points}
      active={active}
      onRewind={(parent) => {
        const id = crypto.randomUUID()
        setPoints([...points, { id, label: "New try", time: "Now", parent }])
        setActive(id)
      }}
    />
  )
}
