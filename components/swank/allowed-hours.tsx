"use client"

import * as React from "react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type AllowedHoursProps = {
  agent: string
  /** Start and end in hours. */ value: [number, number]
  onValueChange: (value: [number, number]) => void
  now?: number
  className?: string
}
const hourText = (hour: number) => `${Math.floor(hour)}:${String(Math.round((hour % 1) * 60)).padStart(2, "0")}`

export function AllowedHours({ agent, value: [start, end], onValueChange, now, className }: AllowedHoursProps) {
  const ruler = React.useRef<HTMLDivElement>(null)
  const set = (kind: "move" | "start" | "end", by: number) => {
    const snap = (n: number) => Math.round(n * 4) / 4
    if (kind === "start") onValueChange([Math.max(0, Math.min(end - 0.5, snap(start + by))), end])
    else if (kind === "end") onValueChange([start, Math.min(24, Math.max(start + 0.5, snap(end + by)))])
    else {
      const from = Math.max(0, Math.min(24 - (end - start), snap(start + by)))
      onValueChange([from, from + end - start])
    }
  }
  const grip = (kind: "move" | "start" | "end") => ({
    onPointerDown: (event: React.PointerEvent<HTMLButtonElement>) => {
      event.stopPropagation()
      const button = event.currentTarget
      button.setPointerCapture(event.pointerId)
      const from = event.clientX
      const width = ruler.current!.clientWidth
      const onMove = (e: PointerEvent) => set(kind, ((e.clientX - from) / width) * 24)
      button.addEventListener("pointermove", onMove)
      button.addEventListener("lostpointercapture", () => button.removeEventListener("pointermove", onMove), { once: true })
    },
    onKeyDown: (event: React.KeyboardEvent) => {
      const by = { ArrowLeft: -0.25, ArrowRight: 0.25 }[event.key]
      if (by) {
        event.preventDefault()
        set(kind, by)
      }
    },
  })
  const active = now !== undefined && now >= start && now < end
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="mb-3 flex items-center gap-2">
        <AgentMark name={agent} working={active} />
        <span className="font-medium">{agent}</span>
        <span className="text-muted-foreground tabular-nums">
          {hourText(start)} to {hourText(end)}
        </span>
        <Badge appearance="outline" className="ml-auto" tone={active ? "green" : "gray"}>
          {active ? "May run now" : "Resting"}
        </Badge>
      </div>
      <div ref={ruler} className="relative h-12 rounded-xl bg-muted/60">
        <div aria-hidden className="absolute inset-x-0 bottom-0 flex justify-between px-px">
          {Array.from({ length: 25 }, (_, i) => (
            <span key={i} className={cn("w-px bg-foreground/20", i % 6 ? "h-1.5" : "h-3")} />
          ))}
        </div>
        <button
          type="button"
          aria-label={`Window from ${hourText(start)} to ${hourText(end)}. Use the arrow keys to move it.`}
          {...grip("move")}
          style={{ left: `${(start / 24) * 100}%`, width: `${((end - start) / 24) * 100}%` }}
          className="absolute inset-y-1 flex cursor-grab touch-none items-center justify-center rounded-lg bg-brand-500/20 ring-1 ring-brand-500/60 outline-none ring-inset focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing"
        >
          <AgentMark name={agent} />
        </button>
        {(["start", "end"] as const).map((kind) => (
          <button
            key={kind}
            type="button"
            aria-label={`Change the ${kind}. ${hourText(kind === "start" ? start : end)}`}
            {...grip(kind)}
            style={{ left: `calc(${((kind === "start" ? start : end) / 24) * 100}% - ${kind === "start" ? 0 : 12}px)` }}
            className="absolute inset-y-1 flex w-3 cursor-ew-resize touch-none items-center justify-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span aria-hidden className="h-4 w-[3px] rounded-full bg-brand-600 before:absolute before:-inset-x-2 before:inset-y-0 dark:bg-brand-400" />
          </button>
        ))}
        {now !== undefined && (
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded-full bg-red-500 ring-2 ring-card before:absolute before:-top-1 before:left-1/2 before:size-2 before:-translate-x-1/2 before:rounded-full before:bg-red-500"
            style={{ left: `${(now / 24) * 100}%` }}
          />
        )}
      </div>
      <div aria-hidden className="mt-1.5 flex justify-between text-[11px] text-muted-foreground tabular-nums">
        {[0, 6, 12, 18, 24].map((hour) => (
          <span key={hour}>{hour}:00</span>
        ))}
      </div>
    </div>
  )
}
