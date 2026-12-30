import * as React from "react"
import { Folder, Globe, Mail, Table2 } from "lucide-react"

import { AgentNetwork } from "@/components/swank/agent-network"
import { useSteps } from "@/components/swank/elapsed-time"

export default function Demo() {
  const [tick] = useSteps(100000, 1500)
  const [ok, setOk] = React.useState(false)
  const plays = [["b-s", "s-web"], ["b-t", "t-sheet"], ["s-files", "t-sheet"], ["b-r"], ["r-mail"]]
  return (
    <AgentNetwork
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
        { id: "b", label: "Wick", kind: "agent", x: 50, y: 8 },
        { id: "s", label: "Finch", kind: "agent", x: 23, y: 28 },
        { id: "t", label: "Tally", kind: "agent", x: 50, y: 30 },
        { id: "r", label: "Baton", kind: "agent", x: 79, y: 28, asks: ok ? undefined : "wants to send 41 emails" },
        { id: "web", label: "Web", kind: "tool", x: 10, y: 50, icon: <Globe /> },
        { id: "files", label: "Files", kind: "tool", x: 34, y: 50, icon: <Folder /> },
        { id: "sheet", label: "Sheets", kind: "tool", x: 60, y: 50, icon: <Table2 /> },
        { id: "mail", label: "Mail", kind: "tool", x: 88, y: 50, icon: <Mail /> },
      ]}
    />
  )
}
