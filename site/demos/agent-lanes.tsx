import * as React from "react"

import { AgentLanes } from "@/components/swank/agent-lanes"
import { useSeconds } from "@/components/swank/elapsed-time"

export default function Demo() {
  const now = 96 + useSeconds(true)
  const [ok, setOk] = React.useState(false)
  return (
    <AgentLanes
      className="max-w-3xl"
      now={now}
      onApprove={() => setOk(true)}
      links={[
        ["a", "b"],
        ["c", "d"],
      ]}
      lanes={[
        {
          agent: "Beacon",
          tasks: [
            { id: "a", start: 4, end: 26, label: "Plan" },
            { id: "e", start: 88, end: 9999, label: "Join answers", live: true },
          ],
        },
        { agent: "Scout", tasks: [{ id: "b", start: 30, end: 74, label: "Read reviews", tone: "violet" }] },
        {
          agent: "Quill",
          tasks: [
            { id: "c", start: 34, end: 58, label: "Draft", tone: "green" },
            { id: "f", start: 64, end: 9999, label: "Send to 41 people", asks: !ok, live: ok, tone: "green" },
          ],
        },
        { agent: "Tally", tasks: [{ id: "d", start: 62, end: 9999, label: "Check the numbers", live: true, tone: "blue" }] },
      ]}
    />
  )
}
