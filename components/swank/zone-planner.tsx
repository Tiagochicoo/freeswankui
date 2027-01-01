"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type PlannerZone = {
  id: string
  /** The city or the person. */
  name: string
  /** A time zone name, such as "Europe/Lisbon". */
  zone: string
  /** Their working hours, 9 to 17 when left out. */
  hours?: [start: number, end: number]
}

export type ZonePlannerProps = {
  /** The first one sets the day that is shown. */
  zones: PlannerZone[]
  /** The start of the chosen time. */
  value: Date
  onValueChange: (value: Date) => void
  /** How long it takes, in whole hours. */
  duration?: number
  className?: string
}

const hourMs = 3_600_000

/** The clock in another place, read from the browser's own time zone data. */
function clockIn(zone: string, time: number) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      hourCycle: "h23",
      hour: "2-digit",
      minute: "2-digit",
      weekday: "short",
      day: "numeric",
      month: "short",
    })
      .formatToParts(time)
      .map((part) => [part.type, part.value])
  )
  return {
    hour: Number(parts.hour),
    minute: Number(parts.minute),
    day: `${parts.weekday} ${parts.day} ${parts.month}`,
    text: `${parts.hour}:${parts.minute}`,
  }
}

/** Midnight of the same day in that place. */
function dayStart(zone: string, time: number) {
  const { day } = clockIn(zone, time)
  let start = Math.floor(time / hourMs) * hourMs
  const { minute } = clockIn(zone, start)
  start -= minute * 60_000
  while (clockIn(zone, start - hourMs).day === day) start -= hourMs
  return start
}

const rate = (hour: number, [start, end]: [number, number]) => (hour >= start && hour < end ? "work" : hour >= 7 && hour < 22 ? "awake" : "night")

export function ZonePlanner({ zones, value, onValueChange, duration = 1, className }: ZonePlannerProps) {
  const time = value.getTime()
  const start = dayStart(zones[0].zone, time)
  const at = Math.floor((time - start) / hourMs)
  const last = 24 - duration
  const hours = Array.from({ length: 24 }, (_, i) => start + i * hourMs)
  const rows = zones.map((zone) => ({
    ...zone,
    cells: hours.map((hour) => clockIn(zone.zone, hour)),
    span: zone.hours ?? ([9, 17] as [number, number]),
  }))
  // A start counts as good when every hour of the meeting is inside everyone's working day.
  const good = hours.map(
    (_, i) =>
      i <= last &&
      rows.every((row) => Array.from({ length: duration }, (_, k) => row.cells[i + k]).every((cell) => rate(cell.hour, row.span) === "work"))
  )
  const asleep = rows.filter((row) => row.cells.slice(at, at + duration).some((cell) => rate(cell.hour, row.span) === "night"))
  const off = rows.filter((row) => row.cells.slice(at, at + duration).some((cell) => rate(cell.hour, row.span) !== "work"))
  const first = good.indexOf(true)
  const set = (i: number) => onValueChange(new Date(start + Math.min(last, Math.max(0, i)) * hourMs))
  const strip = React.useRef<HTMLDivElement>(null)
  const drag = (event: React.PointerEvent) => {
    const box = strip.current!.getBoundingClientRect()
    const next = Math.min(last, Math.max(0, Math.floor(((event.clientX - box.left) / box.width) * 24 - (duration - 1) / 2)))
    if (next !== at) set(next)
  }
  const names = (list: typeof rows) => (list.length > 2 ? `${list.length} places` : list.map((row) => row.name).join(" and "))
  return (
    <section
      aria-label="Time zone planner"
      className={cn("@container w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 p-4 @2xl:grid-cols-[11rem_minmax(0,1fr)] @2xl:p-5">
        <ul className="col-span-2 row-start-1 grid grid-cols-subgrid content-start gap-y-2 @2xl:col-span-1">
          {rows.map((row) => {
            const now = clockIn(row.zone, time)
            const state = rate(now.hour, row.span)
            return (
              <li key={row.id} className="col-span-2 flex h-11 items-center gap-2.5 @2xl:col-span-1">
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-lg",
                    state === "work" ? tones.green.soft : state === "awake" ? tones.amber.soft : tones.violet.soft
                  )}
                >
                  {state === "night" ? (
                    <Moon aria-label="Asleep" className="size-4" />
                  ) : (
                    <Sun aria-label={state === "work" ? "Working" : "Awake"} className="size-4" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{row.name}</span>
                  <span className="block truncate text-xs text-muted-foreground tabular-nums">{now.day}</span>
                </span>
                <span className="text-base font-semibold tracking-[-0.02em] tabular-nums">{now.text}</span>
              </li>
            )
          })}
        </ul>
        <div
          ref={strip}
          role="slider"
          tabIndex={0}
          aria-label="Start time"
          aria-valuemin={0}
          aria-valuemax={last}
          aria-valuenow={at}
          aria-valuetext={`${rows.map((row) => `${clockIn(row.zone, time).text} in ${row.name}`).join(", ")}. ${asleep.length ? "Someone is asleep" : off.length ? "Outside working hours for some" : "Suits everyone"}`}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            drag(event)
          }}
          onPointerMove={(event) => event.buttons === 1 && drag(event)}
          onKeyDown={(event) => {
            const next = { ArrowLeft: at - 1, ArrowDown: at - 1, ArrowRight: at + 1, ArrowUp: at + 1, Home: 0, End: last }[event.key]
            if (next === undefined) return
            event.preventDefault()
            set(next)
          }}
          className="relative col-span-2 mt-4 cursor-ew-resize touch-pan-y space-y-1 rounded-xl outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring @2xl:col-span-1 @2xl:mt-0 @2xl:space-y-2"
        >
          {rows.map((row) => (
            <div key={row.id} className="flex h-8 overflow-hidden rounded-lg @2xl:h-11">
              {row.cells.map((cell, i) => {
                const state = rate(cell.hour, row.span)
                const fresh = cell.hour === 0 && i > 0
                return (
                  <span
                    key={i}
                    className={cn(
                      "relative flex min-w-0 flex-1 items-center justify-center text-[11px] tabular-nums",
                      state === "work"
                        ? "bg-emerald-500/22 font-medium text-emerald-900 dark:bg-emerald-500/25 dark:text-emerald-200"
                        : state === "awake"
                          ? "bg-amber-400/14 text-foreground/65 dark:bg-amber-400/10"
                          : "bg-foreground/5 text-muted-foreground",
                      fresh && "before:absolute before:inset-y-1.5 before:left-0 before:w-px before:bg-foreground/30"
                    )}
                  >
                    <span className={cn("hidden @2xl:block", i === at ? "font-bold" : i % 2 === 1 && "@2xl:hidden @4xl:block")}>{cell.hour}</span>
                  </span>
                )
              })}
            </div>
          ))}
          <div aria-hidden className="flex h-1.5 gap-px">
            {good.map((one, i) => (
              <span
                key={i}
                className={cn(
                  "flex-1 rounded-full",
                  one || (duration > 1 && good.slice(Math.max(0, i - duration + 1), i + 1).includes(true)) ? "bg-emerald-500" : "bg-transparent"
                )}
              />
            ))}
          </div>
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute -inset-y-1.5 left-0 rounded-lg border-2 shadow-[0_2px_10px_rgb(0_0_0/0.14)] transition-[left,border-color] duration-200 ease-out motion-reduce:transition-none",
              asleep.length ? "border-violet-500" : off.length ? "border-amber-500" : "border-emerald-600 dark:border-emerald-400"
            )}
            style={{ left: `${(at / 24) * 100}%`, width: `${(duration / 24) * 100}%` }}
          />
        </div>
      </div>
      <div className="flex min-h-13 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border/70 px-4 py-2.5 @2xl:px-5">
        <p role="status" className="flex items-center gap-2 font-medium">
          <span
            aria-hidden
            className={cn("size-2 rounded-full", asleep.length ? tones.violet.solid : off.length ? tones.amber.solid : tones.green.solid)}
          />
          {asleep.length ? `Night in ${names(asleep)}` : off.length ? `Outside working hours in ${names(off)}` : "Suits everyone"}
        </p>
        {first < 0 ? (
          <span className="text-muted-foreground">No hour suits everyone this day</span>
        ) : (
          !good[at] && (
            <SwankButton size="sm" onClick={() => set(first)}>
              Go to the first good hour
            </SwankButton>
          )
        )}
      </div>
    </section>
  )
}
