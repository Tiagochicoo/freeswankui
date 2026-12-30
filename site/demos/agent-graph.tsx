import * as React from "react"
import { Folder, Globe, Mail, Table2 } from "lucide-react"

import { AgentGraph } from "@/components/swank/agent-graph"
import { useSteps } from "@/components/swank/elapsed-time"

export default function Demo() {
  const [tick] = useSteps(100000, 1500)
  const [ok, setOk] = React.useState(false)
  const plays = [["b-s", "s-web"], ["b-t", "t-sheet"], ["s-files", "t-sheet"], ["b-r"], ["r-mail"]]
  return (
    <AgentGraph
      className="max-w-2xl"
      active={ok ? plays[tick % 5] : plays[tick % 4]}
      onAnswer={() => setOk(true)}
      links={[
        ["b", "s"],
        ["b", "t"],
        ["b", "r"],
        ["s", "web"],
        ["s", "files"],
        ["t", "sheet"],
        ["r", "mail"],
      ]}
      nodes={[
        { id: "b", label: "Beacon", kind: "agent", x: 50, y: 12 },
        { id: "s", label: "Scout", kind: "agent", x: 25, y: 26 },
        { id: "t", label: "Tally", kind: "agent", x: 52, y: 32 },
        { id: "r", label: "Relay", kind: "agent", x: 77, y: 25, asks: ok ? undefined : "wants to send 41 emails" },
        { id: "web", label: "Web", kind: "tool", x: 9, y: 38, icon: <Globe /> },
        { id: "files", label: "Files", kind: "tool", x: 33, y: 45, icon: <Folder /> },
        { id: "sheet", label: "Sheets", kind: "tool", x: 60, y: 46, icon: <Table2 /> },
        { id: "mail", label: "Mail", kind: "tool", x: 90, y: 38, icon: <Mail /> },
      ]}
    />
  )
}
