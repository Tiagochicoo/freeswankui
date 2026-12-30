"use client"

import * as React from "react"

import { AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Card } from "@/components/swank/card"
import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type HealthAgent = { name: string; /** Share of runs that worked per slot, 0 to 100. */ slots: number[]; response: string }

export function AgentHealthCard({
  agents,
  slotLabel = (i) => `Hour ${i + 1}`,
  className,
}: {
  agents: HealthAgent[]
  slotLabel?: (slot: number) => string
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [over, setOver] = React.useState<string>()
  const average = (list: number[]) => list.reduce((a, b) => a + b, 0) / list.length
  const all = agents[0].slots.map((_, i) => average(agents.map((agent) => agent.slots[i])))
  const strip = (slots: number[], name: string, tall?: boolean) => (
    <span
      role="img"
      aria-label={`${name}, ${average(slots).toFixed(1)}% of runs worked`}
      onMouseLeave={() => setOver(undefined)}
      className={cn("flex w-full gap-0.5", tall ? "h-8" : "h-4")}
    >
      {slots.map((value, i) => (
        <span
          key={i}
          onMouseEnter={() => setOver(`${name}, ${slotLabel(i)}: ${Math.round(value)}% worked`)}
          className={cn(
            "flex-1 rounded-[2px] transition-opacity hover:opacity-70",
            value >= 98 ? tones.green.solid : value >= 90 ? tones.amber.solid : tones.red.solid
          )}
        />
      ))}
    </span>
  )
  return (
    <Card
      className={className}
      title={
        <span className="flex items-center gap-2">
          <span className={cn("size-2 rounded-full", average(all) >= 98 ? tones.green.solid : tones.amber.solid)} />
          {average(all).toFixed(1)}% of runs worked
        </span>
      }
      description={over ?? `${agents.length} agents, last ${all.length} hours`}
      action={
        <SwankButton size="sm" variant="ghost" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Together" : "Per agent"}
        </SwankButton>
      }
    >
      <Collapse open={!open}>{strip(all, "All agents", true)}</Collapse>
      <Collapse open={open}>
        <ul className="space-y-3">
          {agents.map((agent) => (
            <li key={agent.name}>
              <p className="mb-1 flex items-center gap-2">
                <AgentMark name={agent.name} className="size-3.5" />
                {agent.name}
                <span className="ml-auto text-xs text-muted-foreground tabular-nums">{agent.response}</span>
                <span className="w-12 text-right text-xs tabular-nums">{average(agent.slots).toFixed(1)}%</span>
              </p>
              {strip(agent.slots, agent.name)}
            </li>
          ))}
        </ul>
      </Collapse>
    </Card>
  )
}
