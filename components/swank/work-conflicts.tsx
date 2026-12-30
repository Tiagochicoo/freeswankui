"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { FlowCanvas } from "@/components/swank/flow-canvas"
import { useWidth } from "@/components/swank/time-lanes"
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
  const [box, room] = useWidth<HTMLDivElement>()
  const resolve = (id: string) => {
    setSolved([...solved, id])
    setPicked(list.find((other) => other.id !== id)?.id ?? "")
    onResolve?.(id)
  }
  if (list.length === 0)
    return (
      <div ref={box} role="status" className={cn("flex w-full items-center justify-center gap-2 rounded-2xl bg-muted/50 py-10 text-[13px] text-muted-foreground", className)}>
        <Check aria-hidden className="size-4 text-emerald-600 dark:text-emerald-400" />
        No work overlaps right now
      </div>
    )
  // Lines need two columns. On a phone each overlap is a card that names its agents.
  if (room > 0 && room < 518)
    return (
      <div ref={box} className={cn("w-full text-[13px]", className)}>
        <ul aria-label="Overlapping work" className="space-y-2.5">
          {list.map((item) => (
            <li key={item.id} className="rounded-2xl bg-card p-3.5 shadow-xs ring-1 ring-border/70">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs leading-5 text-muted-foreground">{item.detail}</p>
                </div>
                <Badge tone={urgencyTone[item.urgency]}>{item.urgency}</Badge>
              </div>
              <div className="mt-3 flex items-center gap-4 border-t border-border/70 pt-3">
                {agents
                  .filter((agent) => item.agents.includes(agent.name))
                  .map((agent) => (
                    <span key={agent.name} title={`Works for ${agent.owner}`} className="flex min-w-0 items-center gap-1.5">
                      <AgentMark name={agent.name} />
                      <span className="truncate font-medium">{agent.name}</span>
                    </span>
                  ))}
                <SwankButton size="sm" className="ml-auto" onClick={() => resolve(item.id)}>
                  Resolve
                </SwankButton>
              </div>
            </li>
          ))}
        </ul>
      </div>
    )
  return (
    <div ref={box} className={cn("w-full text-[13px]", className)}>
    <FlowCanvas
      label="Overlapping work"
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
                picked && !list.find((item) => item.id === picked)?.agents.includes(agent.name) && "opacity-70"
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
                className="flex min-w-0 flex-1 items-center gap-3 rounded-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                onClick={() => resolve(item.id)}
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
    </div>
  )
}
