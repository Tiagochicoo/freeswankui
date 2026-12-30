"use client"

import * as React from "react"
import { Check, Hand, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Spinner } from "@/components/swank/spinner"
import { TimeLanes } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type WorkflowRun = {
  id: string
  name: string
  phases: { label: string; start: number; end: number; state?: "done" | "running" | "failed" | "waiting" }[]
}
const phaseTone = { done: "green", running: "blue", failed: "red", waiting: "amber" } as const
const phaseWord = { done: "done", running: "running", failed: "failed", waiting: "waits for you" } as const

export function WorkflowHistory({
  runs,
  start,
  end,
  now,
  formatTick = String,
  onApprove,
  className,
}: {
  runs: WorkflowRun[]
  start: number
  end: number
  now: number
  formatTick?: (value: number) => string
  onApprove?: (run: string) => void
  className?: string
}) {
  const [picked, setPicked] = React.useState<string>()
  const phase = runs.flatMap((run) => run.phases.map((item, i) => ({ ...item, id: `${run.id}-${i}`, run: run.name }))).find((item) => item.id === picked)
  const mark = (run: WorkflowRun) => {
    const has = (state: string) => run.phases.some((phase) => phase.state === state)
    if (has("failed")) return <X aria-label="Failed" className="size-3.5 text-red-600 dark:text-red-400" />
    if (has("waiting")) return <Hand aria-label="Waits for you" className="size-3.5 text-amber-700 dark:text-amber-400" />
    if (has("running")) return <Spinner label="Running" className="size-3.5 text-brand-600 dark:text-brand-400" />
    return <Check aria-label="Done" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
  }
  const waiting = runs.filter((run) => run.phases.some((phase) => phase.state === "waiting"))
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <TimeLanes
        label="Runs"
        start={start}
        end={end}
        now={now}
        selected={picked}
        onSelect={(id) => setPicked(id === picked ? undefined : id)}
        formatTick={formatTick}
        labelWidth={110}
        laneHeight={40}
        lanes={runs.map((run) => ({
          id: run.id,
          label: (
            <span className="flex items-center gap-2">
              {mark(run)}
              {run.name}
            </span>
          ),
          bars: run.phases.map((phase, i) => ({
            id: `${run.id}-${i}`,
            start: phase.start,
            end: phase.end,
            label: phase.label,
            tone: phaseTone[phase.state ?? "done"],
            live: phase.state === "running",
            ghost: phase.state === "waiting",
            title: `${phase.label}, ${phase.state ?? "done"}`,
          })),
        }))}
      />
      {phase && (
        <p role="status" className="mt-3 border-t border-border/70 pt-3 text-muted-foreground">
          <span className="font-medium text-foreground">{phase.run}</span> {phase.label.toLowerCase()}: {phaseWord[phase.state ?? "done"]}, {formatTick(phase.start)} to {formatTick(phase.end)}
        </p>
      )}
      {waiting.length > 0 && (
        <ul className="mt-3 space-y-2 border-t border-border/70 pt-3">
          {waiting.map((run) => (
            <li key={run.id} className="flex items-center gap-2">
              <Hand aria-hidden className="size-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
              <span className="flex-1">{run.name} waits for your approval</span>
              <SwankButton size="sm" variant="primary" onClick={() => onApprove?.(run.id)}>
                Approve
              </SwankButton>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
