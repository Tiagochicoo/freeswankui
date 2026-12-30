"use client"

import { Hand } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { TimeLanes } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type WorkflowRun = {
  id: string
  name: string
  phases: { label: string; start: number; end: number; state?: "done" | "running" | "failed" | "waiting" }[]
}
const phaseTone = { done: "green", running: "blue", failed: "red", waiting: "amber" } as const

export function WorkflowRunTimeline({
  runs,
  start,
  end,
  now,
  formatTick,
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
  const waiting = runs.filter((run) => run.phases.some((phase) => phase.state === "waiting"))
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <TimeLanes
        label="Runs"
        start={start}
        end={end}
        now={now}
        formatTick={formatTick}
        labelWidth={110}
        laneHeight={38}
        lanes={runs.map((run) => ({
          id: run.id,
          label: run.name,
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
      {waiting.length > 0 && (
        <ul className="mt-3 space-y-2 border-t border-border/70 pt-3">
          {waiting.map((run) => (
            <li key={run.id} className="flex items-center gap-2">
              <Hand aria-hidden className="size-3.5 text-amber-700 dark:text-amber-400" />
              <span className="flex-1">{run.name} waits for your approval</span>
              <SwankButton size="sm" onClick={() => onApprove?.(run.id)}>
                Approve
              </SwankButton>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
