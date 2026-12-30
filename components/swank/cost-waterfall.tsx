"use client"

import * as React from "react"

import { tones } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { shortTokens } from "@/components/swank/context-window"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type CostStep = { label: string; kind: "Model" | "Tool" | "Helper"; cost: number; tokens: number }
const costTone = { Model: "blue", Tool: "amber", Helper: "violet" } as const

export function CostWaterfall({ steps, className }: { steps: CostStep[]; className?: string }) {
  const [unit, setUnit] = React.useState<"Cost" | "Tokens">("Cost")
  const value = (step: CostStep) => (unit === "Cost" ? step.cost : step.tokens)
  const show = (n: number) => (unit === "Cost" ? `$${n.toFixed(n < 0.01 ? 3 : 2)}` : shortTokens(n))
  const sorted = steps.filter((step) => value(step) > 0).toSorted((a, b) => value(b) - value(a))
  const total = sorted.reduce((sum, step) => sum + value(step), 0)
  let at = 0
  return (
    <Card
      className={className}
      title={<span className="tabular-nums">{show(total)}</span>}
      description="for this run"
      action={<SegmentedControl label="Unit" options={["Cost", "Tokens"]} value={unit} onValueChange={setUnit} />}
    >
      <ul className="space-y-2">
        {sorted.map((step) => {
          const left = at
          at += value(step)
          return (
            <li key={step.label} className="grid grid-cols-[7rem_1fr_3.5rem] items-center gap-3">
              <span className="truncate">{step.label}</span>
              <span className="relative h-5 rounded-md bg-foreground/5">
                <span
                  title={step.kind}
                  className={cn("absolute inset-y-0 min-w-0.5 rounded-md transition-[left,width] duration-500", tones[costTone[step.kind]].solid)}
                  style={{ left: `${(left / total) * 100}%`, width: `${(value(step) / total) * 100}%` }}
                />
              </span>
              <span className="text-right text-muted-foreground tabular-nums">{show(value(step))}</span>
            </li>
          )
        })}
      </ul>
      <ul className="mt-4 flex gap-4 text-xs text-muted-foreground">
        {(Object.keys(costTone) as CostStep["kind"][]).map((kind) => (
          <li key={kind} className="flex items-center gap-1.5">
            <span aria-hidden className={cn("size-2 rounded-full", tones[costTone[kind]].solid)} />
            {kind}
          </li>
        ))}
      </ul>
    </Card>
  )
}
