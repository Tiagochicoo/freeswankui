"use client"

import * as React from "react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { FlowCanvas } from "@/components/swank/flow-canvas"
import { cn } from "@/lib/utils"

export type Overlap = { id: string; title: string; detail: string; agents: string[]; urgency: "High" | "Medium" | "Low" }
const urgencyTone = { High: "red", Medium: "amber", Low: "gray" } as const

export function WorkConflicts({
  agents,
  overlaps,
  onResolve,
  className,
}: {
  agents: { name: string; owner: string }[]
  overlaps: Overlap[]
  onResolve?: (id: string) => void
  className?: string
}) {
  const [picked, setPicked] = React.useState(overlaps[0]?.id)
  const [solved, setSolved] = React.useState<string[]>([])
  const rank = { High: 0, Medium: 1, Low: 2 }
  const list = overlaps.filter((item) => !solved.includes(item.id)).toSorted((a, b) => rank[a.urgency] - rank[b.urgency])
  const height = Math.max(agents.length * 54, list.length * 76, 160)
  return (
    <FlowCanvas
      label="Overlapping work"
      className={cn("w-full text-[13px]", className)}
      width={720}
      height={height}
      nodes={[
        ...agents.map((agent, i) => ({
          id: agent.name,
          x: 0,
          y: (i + 0.5) * (height / agents.length) - 21,
          width: 190,
          height: 42,
          body: (
            <div
              className={cn(
                "flex h-10.5 items-center gap-2.5 rounded-xl bg-card px-3 shadow-xs ring-1 ring-border/70 transition-opacity",
                picked && !list.find((item) => item.id === picked)?.agents.includes(agent.name) && "opacity-60"
              )}
            >
              <AgentMark name={agent.name} />
              <span className="font-medium">{agent.name}</span>
              <span className="ml-auto truncate text-xs text-muted-foreground">{agent.owner}</span>
            </div>
          ),
        })),
        ...list.map((item, i) => ({
          id: item.id,
          x: 370,
          y: (i + 0.5) * (height / list.length) - 32,
          width: 350,
          height: 64,
          body: (
            <div
              className={cn(
                "flex h-16 items-center gap-3 rounded-xl bg-card px-3 shadow-xs ring-1 ring-border/70",
                picked === item.id && "ring-2 ring-foreground/50"
              )}
            >
              <button
                type="button"
                aria-pressed={picked === item.id}
                onClick={() => setPicked(item.id)}
                className="flex min-w-0 flex-1 items-center gap-3 rounded text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="w-14 shrink-0">
                  <Badge tone={urgencyTone[item.urgency]}>{item.urgency}</Badge>
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-medium">{item.title}</span>
                  <span className="block truncate text-xs text-muted-foreground">{item.detail}</span>
                </span>
              </button>
              <SwankButton
                size="sm"
                onClick={() => {
                  setSolved([...solved, item.id])
                  setPicked(list.find((other) => other.id !== item.id)?.id ?? "")
                  onResolve?.(item.id)
                }}
              >
                Resolve
              </SwankButton>
            </div>
          ),
        })),
      ]}
      edges={list.flatMap((item) =>
        item.agents.map((agent) => ({ from: agent, to: item.id, tone: urgencyTone[item.urgency], dashed: picked !== item.id }))
      )}
      renderNode={(node) => node.body}
    />
  )
}
