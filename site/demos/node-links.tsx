import * as React from "react"
import { Mail, Send, Sparkles, UserRound } from "lucide-react"

import { type Tone } from "@/components/swank/badge"
import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasObject } from "@/components/swank/canvas-object"
import { NodeCard } from "@/components/swank/node-card"
import { type LinkedNode, type NodeLink, NodeLinks } from "@/components/swank/node-links"

const start = [
  { id: "mail", x: 22, y: 104, width: 168, height: 56, label: "New email", inputs: [], icon: <Mail />, tone: "blue" },
  {
    id: "sort",
    x: 256,
    y: 92,
    width: 168,
    height: 80,
    label: "Sort it",
    outputs: [
      { id: "yes", label: "Sure", tone: "green" },
      { id: "no", label: "Not sure", tone: "amber" },
    ],
    icon: <Sparkles />,
    tone: "violet",
  },
  { id: "reply", x: 494, y: 40, width: 156, height: 56, label: "Send a reply", outputs: [], icon: <Send />, tone: "green" },
  { id: "ask", x: 494, y: 176, width: 156, height: 56, label: "Ask a person", outputs: [], icon: <UserRound />, tone: "amber" },
] satisfies (LinkedNode & { icon: React.ReactNode; tone: Tone })[]
export default function Demo() {
  const [nodes, setNodes] = React.useState<(LinkedNode & { icon: React.ReactNode; tone: Tone })[]>(start)
  const [links, setLinks] = React.useState<NodeLink[]>([
    { id: "1", from: "mail", to: "sort", live: true },
    { id: "2", from: "sort", fromPort: "yes", to: "reply", tone: "green" },
  ])
  return (
    <div className="relative mx-auto h-72 w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <CanvasGrid />
      <NodeLinks
        nodes={nodes}
        links={links}
        onConnect={(ends) => setLinks((old) => [...old, { ...ends, id: crypto.randomUUID() }])}
        onRemove={(id) => setLinks((old) => old.filter((link) => link.id !== id))}
      >
        {nodes.map((node) => (
          <CanvasObject
            key={node.id}
            label={node.label}
            x={node.x}
            y={node.y}
            width={node.width}
            height={node.height}
            onMove={(x, y) => setNodes((old) => old.map((one) => (one.id === node.id ? { ...one, x, y } : one)))}
            className="rounded-2xl"
          >
            <NodeCard className="h-full justify-center" title={node.label} icon={node.icon} tone={node.tone} />
          </CanvasObject>
        ))}
      </NodeLinks>
    </div>
  )
}
