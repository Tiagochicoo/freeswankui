import * as React from "react"

import { AgentMonitor } from "@/components/swank/agent-monitor"

export default function Demo() {
  const [asking, setAsking] = React.useState(true)
  return (
    <AgentMonitor
      className="w-full max-w-sm"
      agent="Beacon"
      task="Clean up old order files"
      cost={0.18}
      done={[
        { label: "Listed 1,204 files", tool: "Files", seconds: 3 },
        { label: "Found 310 older than a year", tool: "Search", seconds: 11 },
        ...(asking ? [] : [{ label: "Answered your question", seconds: 2 }]),
      ]}
      current={asking ? "Wants to delete old files" : "Deleting 310 files"}
      command={asking ? "rm -r archive/orders-2024" : undefined}
      onAllow={() => setAsking(false)}
      onDeny={() => setAsking(false)}
    />
  )
}
