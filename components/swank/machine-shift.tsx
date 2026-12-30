"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type MachineState = "running" | "slow" | "stopped" | "setup"
export type MachineSpan = {
  id: string
  /** Minutes after the shift began. */
  from: number
  to: number
  state: MachineState
  /** Why it stopped. A stop without a reason asks for one. */
  reason?: string
}
export type ShiftMachine = {
  id: string
  name: string
  spans: MachineSpan[]
  /** Parts made so far. */
  made: number
  /** Parts that had to be thrown away. */
  scrap: number
  /** Parts an hour at full speed. */
  speed: number
}

export type MachineShiftProps = {
  /** One bar for each machine. */
  machines: ShiftMachine[]
  /** Called with the reason someone picks for a stop. */
  onReason: (machine: string, span: string, reason: string) => void
  /** The reasons to choose from. */
  reasons: string[]
  /** When the shift began, in minutes after midnight. */
  start: number
  /** Length of the shift in minutes. */
  length?: number
  className?: string
}

const states: Record<MachineState, { label: string; fill: string }> = {
  running: { label: "Running", fill: "bg-emerald-500 dark:bg-emerald-600" },
  slow: { label: "Slow", fill: "bg-amber-400 dark:bg-amber-500" },
  stopped: { label: "Stopped", fill: "bg-red-500" },
  setup: { label: "Setup", fill: "bg-foreground/25" },
}
const spell = (minutes: number) => (minutes >= 60 ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : `${minutes}m`)

/** Availability, speed and quality, each from 0 to 1. Multiplied they give the overall score, known as OEE. */
export function scoreMachine({ spans, made, scrap, speed }: ShiftMachine) {
  const sum = (list: MachineSpan[]) => list.reduce((total, span) => total + span.to - span.from, 0)
  const all = sum(spans)
  const on = sum(spans.filter((span) => span.state === "running" || span.state === "slow"))
  const availability = all ? on / all : 0
  const pace = on ? Math.min(1, made / ((on / 60) * speed)) : 0
  const quality = made ? (made - scrap) / made : 0
  return { availability, pace, quality, score: availability * pace * quality }
}

export function MachineShift({ machines, onReason, reasons, start, length = 480, className }: MachineShiftProps) {
  const first = machines.flatMap((machine) =>
    machine.spans.filter((span) => span.state === "stopped" && !span.reason).map((span) => ({ machine: machine.id, span: span.id }))
  )[0]
  const [picked, setPicked] = React.useState(first)
  const clock = (minutes: number) =>
    `${String(Math.floor((start + minutes) / 60) % 24).padStart(2, "0")}:${String((start + minutes) % 60).padStart(2, "0")}`
  const now = Math.max(...machines.flatMap((machine) => machine.spans.map((span) => span.to)))
  const machine = machines.find((one) => one.id === picked?.machine)
  const span = machine?.spans.find((one) => one.id === picked?.span)
  const lost = new Map<string, number>()
  for (const one of machines)
    for (const part of one.spans)
      if (part.state === "stopped") lost.set(part.reason ?? "No reason yet", (lost.get(part.reason ?? "No reason yet") ?? 0) + part.to - part.from)
  const costs = [...lost].sort((a, b) => b[1] - a[1])
  const hours = Array.from({ length: Math.floor(length / 60) + 1 }, (_, i) => i * 60)
  return (
    <div className={cn("@container w-full text-[13px]", className)}>
      <ul className="space-y-4">
        {machines.map((one) => {
          const { availability, pace, quality, score } = scoreMachine(one)
          const last = one.spans.at(-1)
          return (
            <li key={one.id} className="grid gap-x-4 gap-y-2 @2xl:grid-cols-[9.5rem_minmax(0,1fr)_11rem] @2xl:items-center">
              <div className="flex items-center justify-between gap-2 @2xl:block">
                <h4 className="flex items-center gap-2 font-semibold">
                  <span
                    aria-hidden
                    className={cn("size-2 rounded-full", last && states[last.state].fill, last?.state === "stopped" && "motion-safe:animate-pulse")}
                  />
                  {one.name}
                </h4>
                <p className="text-xs text-muted-foreground tabular-nums @2xl:pl-4">
                  {one.made.toLocaleString("en-US")} made, {one.scrap} scrap
                </p>
              </div>
              <div className="relative flex h-9 overflow-hidden rounded-lg bg-foreground/5">
                {one.spans.map((part) => {
                  const chosen = picked?.span === part.id && picked.machine === one.id
                  const open = part.state === "stopped" && !part.reason
                  return (
                    <button
                      key={part.id}
                      type="button"
                      aria-pressed={chosen}
                      aria-label={`${one.name}, ${states[part.state].label.toLowerCase()} from ${clock(part.from)} to ${clock(part.to)}${part.state === "stopped" ? `, ${part.reason ?? "no reason yet"}` : ""}`}
                      title={`${states[part.state].label}, ${clock(part.from)} to ${clock(part.to)}`}
                      onClick={() => setPicked({ machine: one.id, span: part.id })}
                      style={{ left: `${(part.from / length) * 100}%`, width: `${((part.to - part.from) / length) * 100}%` }}
                      className={cn("group absolute inset-y-0 cursor-pointer border-r border-card outline-none", chosen && "z-10")}
                    >
                      <span
                        className={cn(
                          "absolute inset-0 transition-[filter] group-hover:brightness-110 group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-inset",
                          states[part.state].fill,
                          chosen && "ring-2 ring-foreground ring-inset"
                        )}
                      />
                      {open && (
                        <span
                          aria-hidden
                          className="absolute top-1/2 left-1/2 flex size-4.5 -translate-1/2 items-center justify-center rounded-full bg-white text-[11px] font-bold text-red-700 shadow-sm"
                        >
                          ?
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
              <div className="flex items-center gap-3">
                <p className="w-14 text-2xl font-semibold tracking-[-0.03em] tabular-nums">{Math.round(score * 100)}%</p>
                <div className="flex-1 space-y-1">
                  {[
                    ["Uptime", availability],
                    ["Speed", pace],
                    ["Quality", quality],
                  ].map(([name, part]) => (
                    <div key={name} className="flex items-center gap-2 text-[11px] leading-3 text-muted-foreground">
                      <span className="w-10">{name}</span>
                      <span className="sr-only">{Math.round(Number(part) * 100)}%</span>
                      <span aria-hidden className="h-1 flex-1 overflow-hidden rounded-full bg-foreground/8">
                        <span
                          className="block h-full rounded-full bg-brand-600 transition-[width] duration-500 dark:bg-brand-500"
                          style={{ width: `${Number(part) * 100}%` }}
                        />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      <div aria-hidden className="mt-2 @2xl:pr-48 @2xl:pl-42">
        <div className="relative h-4 text-[11px] text-muted-foreground tabular-nums">
          {hours.map((hour, i) => (
            <span
              key={hour}
              className={cn(
                "absolute -translate-x-1/2 first:translate-x-0",
                i === hours.length - 1 && "-translate-x-full",
                i % 2 && "hidden @3xl:inline"
              )}
              style={{ left: `${(hour / length) * 100}%` }}
            >
              {clock(hour)}
            </span>
          ))}
          {now < length && (
            <span className="absolute -top-1 size-1.5 -translate-x-1/2 rounded-full bg-foreground" style={{ left: `${(now / length) * 100}%` }} />
          )}
        </div>
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-3.5 gap-y-1 text-xs text-muted-foreground">
        {Object.values(states).map((state) => (
          <li key={state.label} className="flex items-center gap-1.5">
            <span aria-hidden className={cn("size-2 rounded-full", state.fill)} /> {state.label}
          </li>
        ))}
      </ul>
      <div className="mt-4 grid gap-4 border-t border-border/70 pt-4 @2xl:grid-cols-2">
        <div>
          {machine && span ? (
            <>
              <p className="font-semibold">
                {machine.name}, {states[span.state].label.toLowerCase()} for {spell(span.to - span.from)}
              </p>
              <p className="text-muted-foreground tabular-nums">
                {clock(span.from)} to {clock(span.to)}
              </p>
              {span.state === "stopped" && (
                <div role="group" aria-label="Why did it stop?" className="mt-3 flex flex-wrap gap-1.5">
                  {reasons.map((reason) => (
                    <SwankButton
                      key={reason}
                      size="sm"
                      aria-pressed={span.reason === reason}
                      className="aria-pressed:bg-foreground/10 aria-pressed:ring-foreground/30"
                      onClick={() => onReason(machine.id, span.id, reason)}
                    >
                      {span.reason === reason && <Check />}
                      {reason}
                    </SwankButton>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="text-muted-foreground">Press a part of the bar to see what happened.</p>
          )}
        </div>
        <div>
          <h4 className="font-semibold">Time lost</h4>
          <ul className="mt-2 space-y-2">
            {costs.map(([reason, minutes]) => (
              <li key={reason} className="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)_3.5rem] items-center gap-2">
                <span
                  className={cn(
                    "truncate",
                    !lost.has(reason) || reason === "No reason yet" ? "text-red-700 dark:text-red-400" : "text-muted-foreground"
                  )}
                >
                  {reason}
                </span>
                <span aria-hidden className="h-2 overflow-hidden rounded-full bg-foreground/6">
                  <span
                    className="block h-full rounded-full bg-red-500 transition-[width] duration-500"
                    style={{ width: `${(minutes / costs[0][1]) * 100}%` }}
                  />
                </span>
                <span className="text-right font-medium tabular-nums">{spell(minutes)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
