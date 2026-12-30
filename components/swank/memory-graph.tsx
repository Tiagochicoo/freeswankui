import * as React from "react"

import { AgentMark } from "@/components/swank/agent-mark"
import { FlowBox, FlowCanvas } from "@/components/swank/flow-canvas"
import { cn } from "@/lib/utils"

export type GraphMemory = { id: string; text: string; source: string }
export type GraphTool = { id: string; label: string; icon: React.ReactNode }

export function MemoryGraph({
  agent,
  memories,
  tools,
  using = [],
  className,
}: {
  agent: string
  memories: GraphMemory[]
  tools: GraphTool[]
  /** Ids of memories and tools in use right now. */ using?: string[]
  className?: string
}) {
  const height = Math.max(memories.length * 76, tools.length * 60, 200)
  const nodes = [
    ...memories.map((memory, i) => ({
      id: memory.id,
      x: 0,
      y: (i + 0.5) * (height / memories.length) - 32,
      width: 240,
      height: 64,
      body: (
        <div className="flex h-16 flex-col justify-center rounded-xl bg-card px-3 shadow-xs ring-1 ring-border/70">
          <p className="line-clamp-2 leading-4.5">{memory.text}</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{memory.source}</p>
        </div>
      ),
    })),
    {
      id: "agent",
      x: 340,
      y: height / 2 - 42,
      width: 84,
      height: 84,
      body: (
        <div className="flex size-21 flex-col items-center justify-center gap-1.5 rounded-3xl bg-card shadow-sm ring-1 ring-border">
          <AgentMark name={agent} working={using.length > 0} className="size-7" />
          <span className="text-xs font-medium">{agent}</span>
        </div>
      ),
    },
    ...tools.map((tool, i) => ({
      id: tool.id,
      x: 540,
      y: (i + 0.5) * (height / tools.length) - 22,
      width: 160,
      height: 44,
      body: <FlowBox icon={tool.icon} title={tool.label} active={using.includes(tool.id)} />,
    })),
  ]
  return (
    <FlowCanvas
      label={`What ${agent} knows and can use`}
      className={cn("w-full text-[13px]", className)}
      width={700}
      height={height}
      nodes={nodes}
      compact={{
        width: 330,
        height: memories.length * 72 + 104 + tools.length * 54 - 10,
        axis: "rail",
        at: Object.fromEntries([
          ...memories.map((memory, i) => [memory.id, { x: 48, y: i * 72, width: 282 }]),
          ["agent", { x: 0, y: memories.length * 72 + 4 }],
          ...tools.map((tool, i) => [tool.id, { x: 48, y: memories.length * 72 + 104 + i * 54, width: 282 }]),
        ]),
      }}
      edges={[
        ...memories.map((memory) => ({ from: memory.id, to: "agent", tone: "violet" as const, live: using.includes(memory.id) })),
        ...tools.map((tool) => ({
          from: "agent",
          to: tool.id,
          tone: "blue" as const,
          live: using.includes(tool.id),
          dashed: !using.includes(tool.id),
        })),
      ]}
      renderNode={(node) => node.body}
    />
  )
}
