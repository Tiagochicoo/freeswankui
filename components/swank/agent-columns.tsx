"use client"

import * as React from "react"
import { Check, CircleDashed, Hand, X } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge, tones } from "@/components/swank/badge"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type FleetAgent = {
  name: string
  task: string
  state: "Working" | "Needs you" | "Done" | "Failed"
  helpers: { name: string; text: string; done?: boolean }[]
}
export type AgentColumnsProps = {
  agents: FleetAgent[]
  /** Name of the open column. Pass it with onOpenChange to control it yourself. */
  open?: string
  defaultOpen?: string
  onOpenChange?: (name: string) => void
  className?: string
}
const fleetTone = { Working: "blue", "Needs you": "amber", Done: "green", Failed: "red" } as const
const fleetBar = { Working: tones.blue.solid, "Needs you": tones.amber.solid, Done: tones.green.solid, Failed: tones.red.solid }

function HelperState({ agent, done }: { agent: FleetAgent; done?: boolean }) {
  if (done) return <Check aria-label="Done" className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
  if (agent.state === "Needs you") return <Hand aria-label="Waits for you" className="size-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
  if (agent.state === "Failed") return <X aria-label="Failed" className="size-3.5 shrink-0 text-red-600 dark:text-red-400" />
  if (agent.state === "Done") return <CircleDashed aria-label="Skipped" className="size-3.5 shrink-0 text-muted-foreground" />
  return <Spinner label="Working" className="size-3.5 shrink-0 text-brand-600 dark:text-brand-400" />
}

export function AgentColumns({ agents, open: given, defaultOpen, onOpenChange, className }: AgentColumnsProps) {
  const [own, setOwn] = React.useState(defaultOpen ?? agents[0]?.name)
  const open = given ?? own
  return (
    <ul className={cn("flex w-full gap-2 text-[13px] max-sm:flex-col", className)}>
      {agents.map((agent) => {
        const on = open === agent.name
        const done = agent.helpers.filter((helper) => helper.done).length
        return (
          <li
            key={agent.name}
            className={cn(
              "flex min-w-0 basis-0 flex-col overflow-hidden rounded-2xl bg-card shadow-xs ring-1 ring-border/70 transition-[flex-grow,box-shadow] duration-450 ease-[cubic-bezier(.3,1.15,.4,1)] motion-reduce:transition-none max-sm:basis-auto",
              on ? "grow-[2.2] shadow-sm" : "grow hover:ring-foreground/20"
            )}
          >
            <button
              type="button"
              aria-expanded={on}
              onClick={() => {
                setOwn(agent.name)
                onOpenChange?.(agent.name)
              }}
              className="block w-full rounded-t-2xl p-4 pb-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            >
              <span className="flex items-start justify-between gap-2">
                <AgentMark tile name={agent.name} working={agent.state === "Working"} className="size-10.5 rounded-xl" />
                <Badge
                  appearance="outline"
                  tone={fleetTone[agent.state]}
                  dot={agent.state === "Working" || agent.state === "Needs you" ? "live" : true}
                >
                  {agent.state}
                </Badge>
              </span>
              <span className="mt-3 block font-semibold tracking-[-0.01em]">{agent.name}</span>
              <span className="block truncate text-muted-foreground">{agent.task}</span>
            </button>
            <ul className="flex-1 px-4">
              {agent.helpers.map((helper) => (
                <li key={helper.name} className="flex h-9 items-center gap-2 border-t border-border/60">
                  <AgentMark name={helper.name} working={!helper.done && agent.state === "Working"} />
                  <span className="truncate font-medium">{helper.name}</span>
                  <span
                    className={cn(
                      "min-w-0 flex-1 truncate text-muted-foreground transition-opacity duration-300",
                      on ? "opacity-100 delay-150" : "sm:opacity-0"
                    )}
                  >
                    {helper.text}
                  </span>
                  <HelperState agent={agent} done={helper.done} />
                </li>
              ))}
            </ul>
            <div className="mt-2 flex items-center gap-2.5 px-4 pb-4 text-xs text-muted-foreground tabular-nums">
              <span aria-hidden className="flex h-1 flex-1 gap-0.5">
                {agent.helpers.map((helper, i) => (
                  <span
                    key={helper.name}
                    className={cn("flex-1 rounded-full transition-colors", i < done ? fleetBar[agent.state] : "bg-foreground/10")}
                  />
                ))}
              </span>
              {done} of {agent.helpers.length}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
