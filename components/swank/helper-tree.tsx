"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { IconButton } from "@/components/swank/icon-button"
import { StatusPill } from "@/components/swank/status-pill"
import { cn } from "@/lib/utils"

export type TreeAgent = {
  id: string
  name: string
  task: string
  parent?: string
  state: "running" | "done" | "waiting" | "failed"
  /** Its own cost in dollars. */ cost: number
}
const treeTone = { running: "info", done: "success", waiting: "neutral", failed: "danger" } as const

export function HelperTree({ agents, className }: { agents: TreeAgent[]; className?: string }) {
  const [closed, setClosed] = React.useState<string[]>([])
  const kids = (id?: string) => agents.filter((agent) => agent.parent === id)
  const sum = (agent: TreeAgent): number => agent.cost + kids(agent.id).reduce((total, kid) => total + sum(kid), 0)
  const card = (agent: TreeAgent) => {
    const below = kids(agent.id)
    const open = !closed.includes(agent.id)
    return (
        <div className={cn("rounded-xl bg-card p-3 text-left shadow-xs ring-1 ring-border/70", agent.state === "running" && "ring-blue-500/50")}>
          <div className="flex items-center gap-2">
            <AgentMark name={agent.name} working={agent.state === "running"} />
            <span className="min-w-0 flex-1 truncate font-medium">{agent.name}</span>
            {below.length > 0 && (
              <IconButton
                small
                label={`${open ? "Fold" : "Unfold"} ${agent.name}`}
                aria-expanded={open}
                className="-my-1 -mr-1"
                onClick={() => setClosed(open ? [...closed, agent.id] : closed.filter((id) => id !== agent.id))}
              >
                {open ? <Minus /> : <Plus />}
              </IconButton>
            )}
          </div>
          <p className="mt-1 truncate text-xs text-muted-foreground">{agent.task}</p>
          <p className="mt-2.5 flex items-center justify-between text-xs">
            <StatusPill tone={treeTone[agent.state]} live={agent.state === "running"}>
              {agent.state[0].toUpperCase() + agent.state.slice(1)}
            </StatusPill>
            <span title="With everyone below" className="text-muted-foreground tabular-nums">
              ${sum(agent).toFixed(2)}
            </span>
          </p>
        </div>
    )
  }
  /** The same tree as an indented list, for phones. */
  const row = (agent: TreeAgent): React.ReactNode => {
    const below = kids(agent.id)
    return (
      <li key={agent.id} className={cn("relative pt-2", agent.parent && "pl-5")}>
        {agent.parent && (
          <>
            <span aria-hidden className="absolute top-0 left-2 h-8 w-3 rounded-bl-lg border-b border-l border-input" />
            <span aria-hidden className="absolute inset-y-0 left-2 border-l border-input [li:last-child>&]:hidden" />
          </>
        )}
        {card(agent)}
        {below.length > 0 && !closed.includes(agent.id) && <ul>{below.map(row)}</ul>}
      </li>
    )
  }
  const branch = (agent: TreeAgent): React.ReactNode => {
    const below = kids(agent.id)
    const open = !closed.includes(agent.id)
    return (
      <li
        key={agent.id}
        className="relative flex flex-col items-center px-2 before:absolute before:-top-4 before:left-0 before:h-px before:w-1/2 before:bg-border after:absolute after:-top-4 after:right-0 after:h-px after:w-1/2 after:bg-border first:before:hidden last:after:hidden"
      >
        {agent.parent && <span aria-hidden className="absolute -top-4 h-4 w-px bg-border" />}
        <div className="w-44">{card(agent)}</div>
        {below.length > 0 && open && (
          <>
            <span aria-hidden className="h-4 w-px bg-border" />
            <ul className="flex pt-4">{below.map(branch)}</ul>
          </>
        )}
        {below.length > 0 && !open && <span className="mt-1.5 text-xs text-muted-foreground">{below.length} hidden</span>}
      </li>
    )
  }
  return (
    <div className={cn("w-full overflow-x-auto pb-2 text-[13px]", className)}>
      <ul className="p-1 sm:hidden">{kids(undefined).map(row)}</ul>
      <ul className="mx-auto flex w-max p-1 max-sm:hidden">{kids(undefined).map(branch)}</ul>
    </div>
  )
}
