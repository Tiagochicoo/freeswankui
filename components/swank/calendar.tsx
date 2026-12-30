"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { AvatarStack } from "@/components/swank/avatar"
import { type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { addDays, addMonths, sameDay } from "@/components/swank/month-grid"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type CalendarEvent = { id: string; title: string; start: Date; end: Date; tone?: Tone; people?: string[]; detail?: string }

export const startOfWeek = (date: Date, weekStart = 1) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() - weekStart + 7) % 7))

const minutesOf = (date: Date) => date.getHours() * 60 + date.getMinutes()
const clock = (date: Date) => date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(":00", "")

/** Puts overlapping events side by side. */
function columnsFor(events: CalendarEvent[]) {
  const sorted = [...events].sort((a, b) => +a.start - +b.start)
  const placed: { event: CalendarEvent; column: number; group: number }[] = []
  let group = 0
  let groupEnd = 0
  for (const event of sorted) {
    if (+event.start >= groupEnd) group++
    groupEnd = Math.max(groupEnd, +event.end)
    let column = 0
    while (placed.some((p) => p.group === group && p.column === column && +p.event.end > +event.start)) column++
    placed.push({ event, column, group })
  }
  return placed.map((p) => ({ ...p, of: Math.max(...placed.filter((q) => q.group === p.group).map((q) => q.column)) + 1 }))
}

export type CalendarGridProps = {
  days: Date[]
  events: CalendarEvent[]
  selected?: string
  onSelect?: (event: CalendarEvent) => void
  /** Called with the time of an empty slot. */ onCreate?: (start: Date) => void
  /** First and last hour shown. */ hours?: [number, number]
  now?: Date
  className?: string
}

export function CalendarGrid({ days, events, selected, onSelect, onCreate, hours = [8, 19], now = new Date(), className }: CalendarGridProps) {
  const [first, last] = hours
  const size = 48
  const top = (date: Date) => ((minutesOf(date) - first * 60) / 60) * size
  return (
    <div className={cn("w-full overflow-auto text-xs", className)}>
      <div style={{ minWidth: 48 + days.length * 92 }}>
        <div className="sticky top-0 z-20 flex border-b border-border/70 bg-background pl-12">
          {days.map((day) => (
            <div
              key={+day}
              aria-current={sameDay(day, now) ? "date" : undefined}
              className={cn("flex-1 py-2 text-center text-muted-foreground", sameDay(day, now) && "font-medium text-blue-700 dark:text-blue-400")}
            >
              {day.toLocaleDateString("en-US", { weekday: "short" })}{" "}
              <span className={cn("tabular-nums", sameDay(day, now) ? "" : "text-foreground")}>{day.getDate()}</span>
            </div>
          ))}
        </div>
        <div className="relative flex" style={{ height: (last - first) * size }}>
          <div aria-hidden className="relative w-12 shrink-0">
            {Array.from({ length: last - first - 1 }, (_, i) => (
              <span
                key={i}
                className="absolute right-2 -translate-y-1/2 text-[11px] text-muted-foreground tabular-nums"
                style={{ top: (i + 1) * size }}
              >
                {((first + i) % 12) + 1} {first + i + 1 < 12 ? "AM" : "PM"}
              </span>
            ))}
          </div>
          {days.map((day) => (
            <div key={+day} className="relative min-w-0 flex-1 border-l border-border/60">
              {Array.from({ length: last - first }, (_, i) =>
                onCreate ? (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Add at ${clock(new Date(day.getFullYear(), day.getMonth(), day.getDate(), first + i))} on ${day.toLocaleDateString("en-US", { weekday: "long" })}`}
                    onClick={() => onCreate(new Date(day.getFullYear(), day.getMonth(), day.getDate(), first + i))}
                    className="absolute inset-x-0 border-b border-border/60 outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                    style={{ top: i * size, height: size }}
                  />
                ) : (
                  <span key={i} aria-hidden className="absolute inset-x-0 border-b border-border/60" style={{ top: i * size, height: size }} />
                )
              )}
              {columnsFor(events.filter((event) => sameDay(event.start, day))).map(({ event, column, of }) => {
                const height = Math.max(22, ((+event.end - +event.start) / 3_600_000) * size - 2)
                return (
                  <button
                    key={event.id}
                    type="button"
                    aria-pressed={selected === event.id}
                    onClick={() => onSelect?.(event)}
                    className="absolute z-10 overflow-hidden rounded-lg bg-background text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    style={{ top: top(event.start) + 1, height, left: `calc(${(column / of) * 100}% + 2px)`, width: `calc(${100 / of}% - 4px)` }}
                  >
                    <span
                      className={cn(
                        "flex size-full flex-col overflow-hidden rounded-lg border-l-2 border-current/60 px-1.5 leading-4",
                        height > 30 ? "py-1" : "justify-center",
                        tones[event.tone ?? "blue"].soft,
                        selected === event.id && "ring-2 ring-current/50 ring-inset"
                      )}
                    >
                      <span className="truncate font-medium">{event.title}</span>
                      {height > 36 && (
                        <span className="truncate opacity-75">
                          {clock(event.start)} to {clock(event.end)}
                        </span>
                      )}
                      {height > 74 && event.people && (
                        <span className="mt-auto pb-0.5">
                          <AvatarStack names={event.people} />
                        </span>
                      )}
                    </span>
                  </button>
                )
              })}
              {sameDay(day, now) && minutesOf(now) > first * 60 && minutesOf(now) < last * 60 && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 z-10 h-px bg-red-500 before:absolute before:-top-[3px] before:-left-1 before:size-[7px] before:rounded-full before:bg-red-500"
                  style={{ top: top(now) }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function CalendarMonth({
  month,
  events,
  selected,
  onSelect,
  onPickDay,
  className,
}: {
  month: Date
  events: CalendarEvent[]
  selected?: string
  onSelect?: (event: CalendarEvent) => void
  onPickDay?: (day: Date) => void
  className?: string
}) {
  const first = startOfWeek(new Date(month.getFullYear(), month.getMonth(), 1))
  const today = new Date()
  return (
    <div className={cn("w-full text-xs", className)}>
      <div className="grid grid-cols-7 border-b border-border/70 text-center text-muted-foreground">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className="py-2">
            {addDays(first, i).toLocaleDateString("en-US", { weekday: "short" })}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {Array.from({ length: 42 }, (_, i) => {
          const day = addDays(first, i)
          const list = events.filter((event) => sameDay(event.start, day)).sort((a, b) => +a.start - +b.start)
          return (
            <div
              key={i}
              className={cn(
                "min-h-22 min-w-0 border-b border-border/60 p-1 not-nth-[7n]:border-r",
                day.getMonth() !== month.getMonth() && "bg-muted/30 text-muted-foreground"
              )}
            >
              <button
                type="button"
                aria-label={day.toLocaleDateString("en-US", { month: "long", day: "numeric" })}
                onClick={() => onPickDay?.(day)}
                className={cn(
                  "mb-0.5 flex size-5.5 items-center justify-center rounded-full tabular-nums outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                  sameDay(day, today) && "bg-blue-600 font-medium text-white hover:bg-blue-600"
                )}
              >
                {day.getDate()}
              </button>
              <div className="space-y-0.5">
                {list.slice(0, 3).map((event) => (
                  <button
                    key={event.id}
                    type="button"
                    aria-pressed={selected === event.id}
                    onClick={() => onSelect?.(event)}
                    className={cn(
                      "block w-full truncate rounded px-1.5 text-left leading-4.5 font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      tones[event.tone ?? "blue"].soft
                    )}
                  >
                    {event.title}
                  </button>
                ))}
                {list.length > 3 && <span className="px-1.5 text-muted-foreground">{list.length - 3} more</span>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export type CalendarProps = {
  events: CalendarEvent[]
  defaultDate?: Date
  defaultView?: "Day" | "Week" | "Month"
  selected?: string
  onSelect?: (event: CalendarEvent) => void
  onCreate?: (start: Date) => void
  hours?: [number, number]
  /** Buttons on the right of the toolbar. */ actions?: React.ReactNode
  className?: string
}

export function Calendar({ events, defaultDate, defaultView = "Week", selected, onSelect, onCreate, hours, actions, className }: CalendarProps) {
  const [date, setDate] = React.useState(() => defaultDate ?? new Date())
  const [view, setView] = React.useState(defaultView)
  const step = (n: number) => setDate(view === "Month" ? addMonths(date, n) : addDays(date, n * (view === "Week" ? 7 : 1)))
  const days = view === "Day" ? [date] : Array.from({ length: 7 }, (_, i) => addDays(startOfWeek(date), i))
  return (
    <section aria-label="Calendar" className={cn("flex w-full min-w-0 flex-col bg-background text-[13px]", className)}>
      <header className="flex flex-wrap items-center gap-2 border-b border-border/70 p-3">
        <h2 aria-live="polite" className="mr-1 text-[15px] font-semibold tracking-[-0.01em]">
          {date.toLocaleDateString("en-US", { month: "long", year: "numeric", ...(view === "Day" ? { day: "numeric" } : {}) })}
        </h2>
        <SwankButton variant="ghost" size="icon-sm" aria-label="Previous" onClick={() => step(-1)}>
          <ChevronLeft />
        </SwankButton>
        <SwankButton size="sm" onClick={() => setDate(new Date())}>
          Today
        </SwankButton>
        <SwankButton variant="ghost" size="icon-sm" aria-label="Next" onClick={() => step(1)}>
          <ChevronRight />
        </SwankButton>
        <div className="ml-auto flex items-center gap-2">
          <SegmentedControl label="View" options={["Day", "Week", "Month"]} value={view} onValueChange={setView} />
          {actions}
        </div>
      </header>
      {view === "Month" ? (
        <CalendarMonth
          month={date}
          events={events}
          selected={selected}
          onSelect={onSelect}
          onPickDay={(day) => {
            setDate(day)
            setView("Day")
          }}
        />
      ) : (
        <CalendarGrid
          className="min-h-0 flex-1"
          days={days}
          events={events}
          selected={selected}
          onSelect={onSelect}
          onCreate={onCreate}
          hours={hours}
        />
      )}
    </section>
  )
}
