"use client"

import * as React from "react"
import { Hand } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankButton } from "@/components/swank/button"
import { clock } from "@/components/swank/elapsed-time"
import { type LaneBar, TimeLanes } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type AgentLane = { agent: string; tasks: (LaneBar & { /** Waits for the person. */ asks?: boolean })[] }
export type LiveScheduleProps = {
  lanes: AgentLane[]
  /** Seconds since the start. */ now: number
  /** Seconds shown. */ span?: number
  links?: [string, string][]
  onApprove?: (id: string) => void
  className?: string
}

export function LiveSchedule({ lanes, now, span = 120, links, onApprove, className }: LiveScheduleProps) {
  const [picked, setPicked] = React.useState<string>()
  const start = Math.max(0, now - span * 0.8)
  const task = lanes.flatMap((lane) => lane.tasks).find((item) => item.id === picked)
  const ask = lanes.flatMap((lane) => lane.tasks.map((item) => ({ ...item, agent: lane.agent }))).find((item) => item.asks)
  return (
    <section aria-label="Agents now" className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <TimeLanes
        label="Agents over time"
        start={start}
        end={start + span}
        now={now}
        laneHeight={44}
        labelWidth={96}
        selected={picked}
        onSelect={setPicked}
        links={links}
        formatTick={clock}
        ticks={Array.from({ length: 5 }, (_, i) => Math.ceil(start / (span / 4)) * (span / 4) + i * (span / 4)).filter((tick) => tick <= start + span)}
        lanes={lanes.map((lane) => ({
          id: lane.agent,
          label: (
            <span className="flex items-center gap-2">
              <AgentMark name={lane.agent} working={lane.tasks.some((item) => item.live)} />
              {lane.agent}
            </span>
          ),
          bars: lane.tasks
            .filter((item) => item.start < now)
            .map((item) => ({ ...item, end: Math.min(item.end, now), live: item.live, tone: item.asks ? "amber" : item.tone })),
        }))}
      />
      {ask && task && task.id !== ask.id && (
        <p role="status" className="mt-3 border-t border-border/70 pt-3 text-muted-foreground">
          <span className="font-medium text-foreground">{task.label}</span> {clock(Math.min(task.end, now) - task.start)}
        </p>
      )}
      <div className="mt-3 flex min-h-8 items-center gap-2 border-t border-border/70 pt-3 text-muted-foreground">
        {ask ? (
          <>
            <Hand aria-hidden className="size-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
            <span className="min-w-0 flex-1">
              <span className="font-medium text-foreground">{ask.agent}</span> needs your OK: {ask.label}
            </span>
            <SwankButton size="sm" variant="primary" onClick={() => onApprove?.(ask.id)}>
              Approve
            </SwankButton>
          </>
        ) : task ? (
          <span>
            {task.label}: {clock(Math.min(task.end, now) - task.start)}
          </span>
        ) : (
          <span>Nobody is waiting for you.</span>
        )}
      </div>
    </section>
  )
}
