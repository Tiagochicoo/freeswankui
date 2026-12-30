import * as React from "react"
import { Croissant } from "lucide-react"

import { AgentNode } from "@/components/swank/agent-node"
import { SwankButton } from "@/components/swank/button"

export default function Demo() {
  const [running, setRunning] = React.useState(true)
  return (
    <div className="flex flex-col items-center gap-4">
      <AgentNode
        className="max-w-60"
        icon={<Croissant />}
        name="Bake planner"
        handle="@bake-planner"
        running={running}
        status={running ? "Checking the weather" : "Resting"}
        description="Decides every evening how much of each bread to bake, so little is left and nobody goes without."
        stats={[
          { label: "Runs", value: "96" },
          { label: "Takes", value: "41 s" },
          { label: "Last", value: "21:00" },
        ]}
        onEdit={() => {}}
      />
      <SwankButton size="sm" onClick={() => setRunning(!running)}>
        {running ? "Stop" : "Run"}
      </SwankButton>
    </div>
  )
}
