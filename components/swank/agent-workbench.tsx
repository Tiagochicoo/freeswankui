import * as React from "react"
import { FileText } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankAvatar } from "@/components/swank/avatar"
import { FlowBox, FlowCanvas } from "@/components/swank/flow-canvas"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { StatusPill } from "@/components/swank/status-pill"
import { cn } from "@/lib/utils"

export type AgentWorkbenchProps = {
  agent: string
  person: string
  task: string
  doing: string
  files: { id: string; name: string }[]
  tools: { id: string; name: string; icon: React.ReactNode }[]
  /** Id of the file or tool in use. */ using?: string
  className?: string
}

export function AgentWorkbench({ agent, person, task, doing, files, tools, using, className }: AgentWorkbenchProps) {
  const height = Math.max(files.length, tools.length) * 58 + 90
  const middle = 230
  const nodes = [
    {
      id: "person",
      x: middle + 60,
      y: 0,
      width: 180,
      height: 44,
      body: (
        <div className="flex h-11 items-center gap-2 rounded-xl bg-muted px-3">
          <SwankAvatar name={person} className="size-6 text-[9px]" />
          <span className="truncate">{task}</span>
        </div>
      ),
    },
    {
      id: "agent",
      x: middle,
      y: height / 2 - 34,
      width: 300,
      height: 104,
      body: (
        <div className="h-26 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border">
          <div className="flex items-center gap-2.5">
            <AgentMark tile name={agent} working />
            <span className="font-semibold">{agent}</span>
            <StatusPill tone="info" live className="ml-auto">
              Working
            </StatusPill>
          </div>
          <p className="mt-3 truncate rounded-lg bg-muted/60 px-2.5 py-1.5">
            <ShimmerText>{doing}</ShimmerText>
          </p>
        </div>
      ),
    },
    ...files.map((file, i) => ({
      id: file.id,
      x: 0,
      y: 90 + i * 58,
      width: 170,
      height: 44,
      body: <FlowBox icon={<FileText />} title={file.name} active={using === file.id} />,
    })),
    ...tools.map((tool, i) => ({
      id: tool.id,
      x: 590,
      y: 90 + i * 58,
      width: 170,
      height: 44,
      body: <FlowBox icon={tool.icon} title={tool.name} active={using === tool.id} />,
    })),
  ]
  return (
    <FlowCanvas
      label={`${agent} at work`}
      className={cn("w-full text-[13px]", className)}
      width={760}
      height={height}
      nodes={nodes}
      compact={{
        width: 330,
        height: 180 + (files.length + tools.length) * 54,
        axis: (edge) => (edge.from === "person" ? "y" : "rail"),
        at: Object.fromEntries([
          ["person", { x: 60, y: 0, width: 210 }],
          ["agent", { x: 0, y: 72, width: 330 }],
          ...[...files, ...tools].map((item, i) => [item.id, { x: 48, y: 190 + i * 54, width: 282 }]),
        ]),
      }}
      edges={[
        { from: "person", to: "agent", axis: "y", tone: "gray" },
        ...files.map((file) => ({
          from: file.id,
          to: "agent",
          tone: using === file.id ? ("blue" as const) : ("gray" as const),
          live: using === file.id,
        })),
        ...tools.map((tool) => ({
          from: "agent",
          to: tool.id,
          tone: using === tool.id ? ("blue" as const) : ("gray" as const),
          live: using === tool.id,
        })),
      ]}
      renderNode={(node) => node.body}
    />
  )
}
