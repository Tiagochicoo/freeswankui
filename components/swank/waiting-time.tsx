"use client"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankButton } from "@/components/swank/button"
import { TimeLanes } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type WaitLane = {
  agent: string
  /** Minutes since the day began. */ work: [number, number][]
  waits: { id: string; start: number; end?: number; ask: string }[]
}

export function WaitingTime({
  lanes,
  start,
  end,
  now,
  onAnswer,
  formatTick,
  className,
}: {
  lanes: WaitLane[]
  start: number
  end: number
  now: number
  onAnswer?: (id: string) => void
  formatTick?: (value: number) => string
  className?: string
}) {
  const waits = lanes.flatMap((lane) => lane.waits.map((wait) => ({ ...wait, agent: lane.agent })))
  const total = waits.reduce((sum, wait) => sum + (wait.end ?? now) - wait.start, 0)
  const open = waits.filter((wait) => wait.end === undefined)
  // Round times: the smallest step that leaves room for the labels.
  const step = [15, 30, 60, 120, 180, 240].find((minutes) => (end - start) / minutes <= 6) ?? 360
  const first = Math.ceil(start / step) * step
  const ticks = Array.from({ length: Math.floor((end - first) / step) + 1 }, (_, i) => first + i * step)
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <p className="mb-3">
        <span className="font-semibold tabular-nums">
          {Math.floor(total / 60) ? `${Math.floor(total / 60)} h ` : ""}
          {Math.round(total % 60)} min
        </span>{" "}
        <span className="text-muted-foreground">of waiting for you today</span>
      </p>
      <TimeLanes
        label="Work and waits"
        start={start}
        end={end}
        now={now}
        labelWidth={90}
        laneHeight={38}
        ticks={ticks}
        formatTick={formatTick}
        lanes={lanes.map((lane) => ({
          id: lane.agent,
          label: (
            <span className="flex items-center gap-2">
              <AgentMark name={lane.agent} />
              {lane.agent}
            </span>
          ),
          bars: [
            ...lane.work.map(([a, b], i) => ({ id: `${lane.agent}${i}`, start: a, end: b, tone: "blue" as const })),
            ...lane.waits.map((wait) => ({
              id: wait.id,
              start: wait.start,
              end: wait.end ?? now,
              tone: "red" as const,
              live: wait.end === undefined,
              title: `Waited: ${wait.ask}`,
            })),
          ],
        }))}
      />
      {open.length > 0 && (
        <ul className="mt-3 space-y-2 border-t border-border/70 pt-3">
          {open.map((wait) => (
            <li key={wait.id} className="flex items-center gap-2">
              <AgentMark name={wait.agent} />
              <span className="min-w-0 flex-1 truncate">{wait.ask}</span>
              <span className="text-xs text-muted-foreground tabular-nums">{Math.round(now - wait.start)} min</span>
              <SwankButton size="sm" onClick={() => onAnswer?.(wait.id)}>
                Answer
              </SwankButton>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
