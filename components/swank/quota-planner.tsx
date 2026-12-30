"use client"

import * as React from "react"
import { Wand2 } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type PlannedRun = { id: string; agent: string; /** Hours, 0 to 24. */ start: number; hours: number; /** Requests per minute. */ load: number }
export type QuotaPlannerProps = { runs: PlannedRun[]; onRunsChange: (runs: PlannedRun[]) => void; limit: number; className?: string }

export function QuotaPlanner({ runs, onRunsChange, limit, className }: QuotaPlannerProps) {
  const track = React.useRef<HTMLDivElement>(null)
  const loadAt = (list: PlannedRun[], hour: number) =>
    list.reduce((sum, run) => sum + (hour >= run.start && hour < run.start + run.hours ? run.load : 0), 0)
  const slots = Array.from({ length: 48 }, (_, i) => loadAt(runs, i / 2))
  const peak = Math.max(...slots)
  const max = Math.max(limit * 1.35, peak)
  const move = (id: string, start: number) =>
    onRunsChange(runs.map((run) => (run.id === id ? { ...run, start: Math.min(24 - run.hours, Math.max(0, Math.round(start * 2) / 2)) } : run)))
  const spread = () => {
    const placed: PlannedRun[] = []
    for (const run of runs.toSorted((a, b) => b.load - a.load)) {
      let best = { start: run.start, peak: Infinity }
      for (let start = 0; start <= 24 - run.hours; start += 0.5) {
        let top = 0
        for (let h = start; h < start + run.hours; h += 0.5) top = Math.max(top, loadAt(placed, h))
        if (top < best.peak || (top === best.peak && Math.abs(start - run.start) < Math.abs(best.start - run.start))) best = { start, peak: top }
      }
      placed.push({ ...run, start: best.start })
    }
    onRunsChange(runs.map((run) => placed.find((item) => item.id === run.id)!))
  }
  const drag = (run: PlannedRun) => (event: React.PointerEvent<HTMLButtonElement>) => {
    const button = event.currentTarget
    button.setPointerCapture(event.pointerId)
    const from = event.clientX
    const width = track.current!.clientWidth
    const onMove = (e: PointerEvent) => move(run.id, run.start + ((e.clientX - from) / width) * 24)
    button.addEventListener("pointermove", onMove)
    button.addEventListener("lostpointercapture", () => button.removeEventListener("pointermove", onMove), { once: true })
  }
  const time = (hour: number) => `${Math.floor(hour)}:${hour % 1 ? "30" : "00"}`
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <p>
          <span className="font-semibold tabular-nums">Peak {peak}</span>
          <span className={cn("ml-2", peak > limit ? tones.red.text : "text-muted-foreground")}>
            {peak > limit ? `${peak - limit} over the limit of ${limit}` : `under the limit of ${limit}`}
          </span>
        </p>
        <SwankButton size="sm" onClick={spread}>
          <Wand2 />
          Spread out
        </SwankButton>
      </div>
      <div className="pl-16">
        <div className="relative flex h-24 items-end gap-px">
          {slots.map((value, i) => (
            <span key={i} className="flex h-full flex-1 flex-col justify-end overflow-hidden rounded-t-[min(3px,var(--radius,3px))]">
              <span className="bg-red-500/80 transition-[height] duration-300" style={{ height: `${(Math.max(0, value - limit) / max) * 100}%` }} />
              <span className="bg-brand-500/70 transition-[height] duration-300" style={{ height: `${(Math.min(value, limit) / max) * 100}%` }} />
            </span>
          ))}
          <span aria-hidden className="absolute inset-x-0 border-t border-dashed border-red-500" style={{ bottom: `${(limit / max) * 100}%` }} />
        </div>
      </div>
      <ul className="mt-2">
        {runs.map((run) => (
          <li key={run.id} className="flex h-9 items-center border-t border-border/60">
            <span className="flex w-16 items-center gap-1.5">
              <AgentMark name={run.agent} className="size-3.5" />
              {run.agent}
            </span>
            <div ref={track} className="relative h-full flex-1">
              <button
                type="button"
                aria-label={`${run.agent}, starts at ${time(run.start)}. Use the arrow keys to move.`}
                onPointerDown={drag(run)}
                onKeyDown={(event) => {
                  const by = { ArrowLeft: -0.5, ArrowRight: 0.5 }[event.key]
                  if (by) {
                    event.preventDefault()
                    move(run.id, run.start + by)
                  }
                }}
                style={{ left: `${(run.start / 24) * 100}%`, width: `${(run.hours / 24) * 100}%` }}
                className={cn(
                  "absolute inset-y-1 cursor-grab touch-none @container truncate rounded-lg px-1.5 shadow-xs ring-1 ring-brand-500/25 transition-shadow ring-inset hover:ring-brand-500/60 text-left text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing",
                  tones.blue.soft
                )}
              >
                {run.load}
                <span className="hidden @[3.25rem]:inline">/min</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div aria-hidden className="mt-1 flex justify-between pl-16 text-[11px] text-muted-foreground tabular-nums">
        {[0, 6, 12, 18, 24].map((hour) => (
          <span key={hour}>{hour}:00</span>
        ))}
      </div>
    </div>
  )
}
