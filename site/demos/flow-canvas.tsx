import * as React from "react"
import { Inbox, Reply, ScanText, UserRound } from "lucide-react"

import { type Tone } from "@/components/swank/badge"
import { FlowBox, FlowCanvas } from "@/components/swank/flow-canvas"

const start = [
  { id: "in", x: 20, y: 90, title: "New ticket", detail: "Email or chat", icon: <Inbox />, tone: "blue" },
  { id: "read", x: 240, y: 90, title: "Read it", detail: "Topic and mood", icon: <ScanText />, tone: "violet" },
  { id: "reply", x: 470, y: 20, title: "Reply", detail: "Sure enough", icon: <Reply />, tone: "green" },
  { id: "ask", x: 470, y: 160, title: "Ask a person", detail: "Not sure", icon: <UserRound />, tone: "amber" },
] as const
export default function Demo() {
  const [nodes, setNodes] = React.useState<{ id: string; x: number; y: number; title: string; detail: string; icon: React.ReactNode; tone: Tone }[]>([
    ...start,
  ])
  return (
    <FlowCanvas
      interactive
      label="Ticket flow"
      className="h-56 sm:h-80 bg-muted/40 rounded-2xl ring-1 ring-border/70"
      width={650}
      height={236}
      nodes={nodes}
      edges={[
        { from: "in", to: "read", live: true },
        { from: "read", to: "reply", label: "82%" },
        { from: "read", to: "ask", label: "18%", dashed: true },
      ]}
      onMove={(id, x, y) => setNodes((old) => old.map((node) => (node.id === id ? { ...node, x, y } : node)))}
      renderNode={(node) => <FlowBox {...node} />}
    />
  )
}
