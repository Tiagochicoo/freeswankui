"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Spinner } from "@/components/swank/spinner"
import { StatusPill } from "@/components/swank/status-pill"
import { cn } from "@/lib/utils"

export type FleetAgent = {
  name: string
  task: string
  state: "Working" | "Needs you" | "Done"
  helpers: { name: string; text: string; done?: boolean }[]
}
const fleetTone = { Working: "info", "Needs you": "warning", Done: "success" } as const

export function AgentFleet({ agents, className }: { agents: FleetAgent[]; className?: string }) {
  const [open, setOpen] = React.useState(agents[0]?.name)
  return (
    <ul className={cn("flex h-72 w-full gap-2 text-[13px] max-sm:h-auto max-sm:flex-col", className)}>
      {agents.map((agent) => {
        const on = open === agent.name
        return (
          <li
            key={agent.name}
            className={cn(
              "min-w-0 overflow-hidden rounded-2xl bg-card shadow-xs ring-1 ring-border/70 transition-[flex-grow] duration-400 ease-out motion-reduce:transition-none",
              on ? "grow-[2.6] basis-0" : "grow basis-0"
            )}
          >
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(agent.name)}
              className="block w-full p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            >
              <span className="flex items-center justify-between gap-2">
                <AgentMark tile name={agent.name} working={agent.state === "Working"} />
                <StatusPill tone={fleetTone[agent.state]} live={agent.state === "Working"}>
                  {agent.state}
                </StatusPill>
              </span>
              <span className="mt-3 block font-semibold">{agent.name}</span>
              <span className={cn("block text-muted-foreground", !on && "truncate")}>{agent.task}</span>
              {!on && (
                <span className="mt-3 flex items-center gap-1">
                  {agent.helpers.map((helper) => (
                    <AgentMark key={helper.name} name={helper.name} className="size-3.5" />
                  ))}
                  <span className="ml-1 truncate text-xs text-muted-foreground tabular-nums">
                    {agent.helpers.filter((h) => h.done).length} of {agent.helpers.length}
                  </span>
                </span>
              )}
            </button>
            {on && (
              <ul className="space-y-1 px-4 pb-4 transition-opacity delay-150 duration-300 starting:opacity-0">
                {agent.helpers.map((helper) => (
                  <li key={helper.name} className="flex h-8 items-center gap-2 rounded-lg bg-muted/50 px-2.5">
                    <AgentMark name={helper.name} working={!helper.done} className="size-3.5" />
                    <span className="font-medium">{helper.name}</span>
                    <span className="min-w-0 flex-1 truncate text-muted-foreground">{helper.text}</span>
                    {helper.done ? (
                      <Check aria-label="Done" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Spinner label="Working" className="size-3.5" />
                    )}
                  </li>
                ))}
              </ul>
            )}
          </li>
        )
      })}
    </ul>
  )
}
