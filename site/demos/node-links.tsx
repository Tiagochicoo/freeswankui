import * as React from "react"
import { Mail, Send, Sparkles, UserRound } from "lucide-react"

import { type Tone } from "@/components/swank/badge"
import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasObject } from "@/components/swank/canvas-object"
import { NodeCard } from "@/components/swank/node-card"
import { type LinkedNode, type NodeLink, NodeLinks } from "@/components/swank/node-links"

import { Scene } from "../canvas-art"

type Step = LinkedNode & { icon: React.ReactNode; tone: Tone; detail: string }
const start = [
  { id: "mail", x: 24, y: 132, width: 176, height: 60, label: "New email", detail: "Support inbox", inputs: [], icon: <Mail />, tone: "blue" },
  {
    id: "sort",
    x: 256,
    y: 112,
    width: 176,
    height: 100,
    label: "Sort it",
    detail: "Six topics",
    outputs: [
      { id: "yes", label: "Sure", tone: "green" },
      { id: "no", label: "Not sure", tone: "amber" },
    ],
    icon: <Sparkles />,
    tone: "violet",
  },
  { id: "reply", x: 488, y: 60, width: 160, height: 60, label: "Send a reply", detail: "Drafted for you", outputs: [], icon: <Send />, tone: "green" },
  { id: "ask", x: 488, y: 216, width: 160, height: 60, label: "Ask a person", detail: "Usually Carla", outputs: [], icon: <UserRound />, tone: "amber" },
] satisfies Step[]
export default function Demo() {
  const [nodes, setNodes] = React.useState<Step[]>(start)
  const [links, setLinks] = React.useState<NodeLink[]>([
    { id: "1", from: "mail", to: "sort", live: true },
    { id: "2", from: "sort", fromPort: "yes", to: "reply", tone: "green" },
  ])
  return (
    <Scene height={330} crop={{ x: 240, width: 424 }}>
      {(zoom) => (
        <>
      <CanvasGrid />
      <NodeLinks
        zoom={zoom}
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
            <NodeCard className="h-full justify-center" title={node.label} subtitle={node.detail} icon={node.icon} tone={node.tone} />
          </CanvasObject>
        ))}
      </NodeLinks>
        </>
      )}
    </Scene>
  )
}
