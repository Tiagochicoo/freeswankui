"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Plus } from "lucide-react"

import { AvatarStack } from "@/components/swank/avatar"
import { type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { addDays, addMonths, daysBetween, sameDay } from "@/components/swank/month-grid"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Skeleton } from "@/components/swank/skeleton"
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
  /** Called with the time of an empty slot. */
  onCreate?: (start: Date) => void
  /** Turns on moving and resizing, by dragging or with Alt and the arrow keys. */
  onChange?: (event: CalendarEvent, start: Date, end: Date) => void
  /** First and last hour shown. They stretch to take in earlier and later events. */
  hours?: [number, number]
  now?: Date
  /** Draws placeholders while the events are on their way. */
  loading?: boolean
  className?: string
}

const size = 48
const quarter = 15
const time = (day: Date, minutes: number) => new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0, minutes)
/** Minutes from the start of the day an event begins on, so one that ends at midnight ends at 1440. */
const span = (event: { start: Date; end: Date }) => {
  const from = minutesOf(event.start)
  return [from, Math.min(1440, from + (+event.end - +event.start) / 60_000)]
}

export function CalendarGrid({
  days,
  events,
  selected,
  onSelect,
  onCreate,
  onChange,
  hours = [8, 19],
  now = new Date(),
  loading,
  className,
}: CalendarGridProps) {
  const scroll = React.useRef<HTMLDivElement>(null)
  const board = React.useRef<HTMLDivElement>(null)
  const hold = React.useRef<{ x: number; y: number; grab: number; resize: boolean } | null>(null)
  const [drag, setDrag] = React.useState<{ event: CalendarEvent; start: Date; end: Date }>()
  const [slot, setSlot] = React.useState<[day: number, hour: number]>([0, 0])
  const dropped = React.useRef(false)

  const visible = events.filter((event) => days.some((day) => sameDay(event.start, day)))
  const first = Math.min(hours[0], ...visible.map((event) => event.start.getHours()))
  const last = Math.max(hours[1], ...visible.map((event) => Math.ceil(span(event)[1] / 60)))
  const y = (minutes: number) => ((minutes - first * 60) / 60) * size
  const shown = drag ? visible.map((event) => (event.id === drag.event.id ? { ...event, start: drag.start, end: drag.end } : event)) : visible
  const today = days.findIndex((day) => sameDay(day, now))
  const [slotDay, slotHour] = [Math.min(slot[0], days.length - 1), Math.max(0, Math.min(last - first - 1, slot[1]))]

  // Opens at the first event or the current time, whichever comes first, with today in view.
  const range = `${+days[0]} ${days.length}`
  React.useLayoutEffect(() => {
    const node = scroll.current!
    const starts = [...visible.map((event) => minutesOf(event.start)), ...(today >= 0 ? [minutesOf(now)] : [])]
    node.scrollTop = starts.length ? y(Math.min(...starts)) - size / 2 : 0
    node.scrollLeft = today > 0 ? ((node.scrollWidth - 48) / days.length) * today : 0
  }, [range])

  const fit = (day: Date, from: number, length: number) => {
    const start = Math.max(first * 60, Math.min(last * 60 - length, from))
    return { start: time(day, start), end: time(day, start + length) }
  }
  const follow = (event: React.PointerEvent, item: CalendarEvent) => {
    const start = hold.current
    if (!start || (!drag && Math.hypot(event.clientX - start.x, event.clientY - start.y) < 4)) return
    const box = board.current!.getBoundingClientRect()
    const minutes = first * 60 + ((event.clientY - box.top) / size) * 60
    const [from, to] = span(item)
    if (start.resize) {
      const end = Math.max(from + quarter, Math.min(last * 60, Math.round(minutes / quarter) * quarter))
      setDrag({ event: item, start: item.start, end: time(item.start, end) })
    } else {
      const day = days[Math.max(0, Math.min(days.length - 1, Math.floor(((event.clientX - box.left) / box.width) * days.length)))]
      setDrag({ event: item, ...fit(day, Math.round((minutes - start.grab) / quarter) * quarter, to - from) })
    }
  }
  const drop = (keep: boolean) => {
    if (drag && keep && (+drag.start !== +drag.event.start || +drag.end !== +drag.event.end)) onChange?.(drag.event, drag.start, drag.end)
    dropped.current = Boolean(drag)
    hold.current = null
    setDrag(undefined)
  }
  const nudge = (event: React.KeyboardEvent, item: CalendarEvent) => {
    if (event.key === "Escape" && drag) return drop(false)
    if (!onChange || !event.altKey) return
    const [from, to] = span(item)
    const step = { ArrowUp: -quarter, ArrowDown: quarter }[event.key]
    const side = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (!step && !side) return
    event.preventDefault()
    if (step && event.shiftKey) onChange(item, item.start, time(item.start, Math.max(from + quarter, Math.min(1440, to + step))))
    else {
      const next = fit(addDays(item.start, side ?? 0), from + (step ?? 0), to - from)
      if (days.some((day) => sameDay(day, next.start))) onChange(item, next.start, next.end)
    }
  }
  const walk = (event: React.KeyboardEvent) => {
    const step = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[event.key]
    if (!step) return
    event.preventDefault()
    const next = [Math.max(0, Math.min(days.length - 1, slotDay + step[0])), Math.max(0, Math.min(last - first - 1, slotHour + step[1]))] as const
    setSlot([...next])
    board.current?.querySelector<HTMLElement>(`[data-slot="${next[0]}-${next[1]}"]`)?.focus()
  }

  return (
    <div
      ref={scroll}
      aria-busy={loading}
      className={cn("w-full overflow-auto overscroll-x-contain bg-card text-xs [scrollbar-width:thin]", className)}
    >
      <div style={{ minWidth: 48 + (days.length > 1 ? days.length * 100 : 0) }}>
        <div className="sticky top-0 z-30 flex border-b border-border/70 bg-card">
          <span className="sticky left-0 z-10 w-12 shrink-0 bg-card" />
          {days.map((day) => {
            const on = sameDay(day, now)
            return (
              <div
                key={+day}
                aria-current={on ? "date" : undefined}
                className={cn("flex h-11 flex-1 items-center justify-center gap-1.5 text-muted-foreground", on && "text-foreground")}
              >
                {day.toLocaleDateString("en-US", { weekday: "short" })}
                <span
                  className={cn(
                    "flex h-6 min-w-6 items-center justify-center rounded-full text-[13px] font-semibold text-foreground tabular-nums",
                    on && "bg-brand-600 text-white"
                  )}
                >
                  {day.getDate()}
                </span>
              </div>
            )
          })}
        </div>
        <div className="relative flex" style={{ height: (last - first) * size }}>
          <div aria-hidden className="sticky left-0 z-20 w-12 shrink-0 bg-card">
            {Array.from({ length: last - first - 1 }, (_, i) => (
              // The current time takes the place of an hour it would touch.
              <span
                key={i}
                hidden={today >= 0 && Math.abs(minutesOf(now) - (first + i + 1) * 60) < 20}
                className="absolute right-2 -translate-y-1/2 text-[11px] whitespace-nowrap text-muted-foreground tabular-nums"
                style={{ top: (i + 1) * size }}
              >
                {((first + i) % 12) + 1} {first + i + 1 < 12 ? "AM" : "PM"}
              </span>
            ))}
            {today >= 0 && minutesOf(now) > first * 60 && minutesOf(now) < last * 60 && (
              <span
                className="absolute right-0.5 -translate-y-1/2 rounded-full bg-red-600 px-1 text-[10px] leading-4 font-medium whitespace-nowrap text-white tabular-nums"
                style={{ top: y(minutesOf(now)) }}
              >
                {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(/ [AP]M/, "")}
              </span>
            )}
          </div>
          <div ref={board} className="flex min-w-0 flex-1">
            {days.map((day, d) => (
              <div key={+day} className={cn("relative min-w-0 flex-1 border-l border-border/60", d === today && days.length > 1 && "bg-brand-500/3")}>
                {Array.from({ length: last - first }, (_, i) =>
                  onCreate ? (
                    <button
                      key={i}
                      type="button"
                      data-slot={`${d}-${i}`}
                      // One stop for Tab. The arrow keys walk the slots.
                      tabIndex={d === slotDay && i === slotHour ? 0 : -1}
                      aria-label={`Add at ${clock(time(day, (first + i) * 60))} on ${day.toLocaleDateString("en-US", { weekday: "long" })}`}
                      onFocus={() => setSlot([d, i])}
                      onKeyDown={walk}
                      onClick={() => onCreate(time(day, (first + i) * 60))}
                      className="group/slot absolute inset-x-0 border-b border-border/60 p-0.5 outline-none"
                      style={{ top: i * size, height: size }}
                    >
                      <span className="flex size-full items-center justify-center rounded-md text-brand-700 opacity-0 transition-opacity group-hover/slot:bg-brand-500/8 group-hover/slot:opacity-100 group-focus-visible/slot:bg-brand-500/8 group-focus-visible/slot:opacity-100 group-focus-visible/slot:ring-2 group-focus-visible/slot:ring-ring dark:text-brand-300">
                        <Plus aria-hidden className="size-3.5" />
                      </span>
                    </button>
                  ) : (
                    <span key={i} aria-hidden className="absolute inset-x-0 border-b border-border/60" style={{ top: i * size, height: size }} />
                  )
                )}
                {loading &&
                  [1 + (d % 3), 4 + ((d * 2) % 3)].map((hour) => (
                    <Skeleton
                      key={hour}
                      className="absolute inset-x-1 rounded-lg"
                      style={{ top: hour * size + 2, height: size * (1 + (d % 2) / 2) }}
                    />
                  ))}
                {!loading &&
                  columnsFor(shown.filter((event) => sameDay(event.start, day))).map(({ event, column, of }) => {
                    const [from, to] = span(event)
                    const height = Math.max(22, ((to - from) / 60) * size - 2)
                    const moving = drag?.event.id === event.id
                    const own = events.find((item) => item.id === event.id)!
                    return (
                      <button
                        key={event.id}
                        type="button"
                        aria-pressed={onSelect && selected === event.id}
                        aria-label={`${event.title}, ${day.toLocaleDateString("en-US", { weekday: "long" })}, ${clock(event.start)} to ${clock(event.end)}`}
                        aria-keyshortcuts={onChange && "Alt+ArrowUp Alt+ArrowDown Alt+ArrowLeft Alt+ArrowRight"}
                        onClick={() => {
                          // The click that ends a drag is not a choice.
                          if (!dropped.current) onSelect?.(own)
                          dropped.current = false
                        }}
                        onKeyDown={(e) => nudge(e, own)}
                        onPointerDown={(e) => {
                          dropped.current = false
                          if (!onChange || e.pointerType === "touch" || e.button) return
                          const box = e.currentTarget.getBoundingClientRect()
                          hold.current = { x: e.clientX, y: e.clientY, grab: ((e.clientY - box.top) / size) * 60, resize: box.bottom - e.clientY < 7 }
                          e.currentTarget.setPointerCapture(e.pointerId)
                        }}
                        onPointerMove={(e) => follow(e, own)}
                        onPointerUp={() => drop(true)}
                        onPointerCancel={() => drop(false)}
                        className={cn(
                          "group/event absolute z-10 overflow-hidden rounded-lg bg-card text-left transition-shadow outline-none hover:z-20 hover:shadow-md focus-visible:z-20 focus-visible:ring-2 focus-visible:ring-ring",
                          moving && "z-20 cursor-grabbing shadow-lg"
                        )}
                        style={{ top: y(from) + 1, height, left: `calc(${(column / of) * 100}% + 2px)`, width: `calc(${100 / of}% - 4px)` }}
                      >
                        <span
                          className={cn(
                            "relative flex size-full flex-col overflow-hidden rounded-lg pr-1.5 pl-3 leading-4",
                            height > 30 ? "py-1.5" : "justify-center",
                            tones[event.tone ?? "blue"].soft,
                            selected === event.id && "shadow-[inset_0_0_0_1.5px_currentColor]"
                          )}
                        >
                          <span aria-hidden className={cn("absolute inset-y-1 left-1 w-[3px] rounded-full", tones[event.tone ?? "blue"].solid)} />
                          <span className={cn("shrink-0 font-medium", height > 54 ? "line-clamp-2" : "truncate")}>{event.title}</span>
                          {height > 42 && (
                            <span className="truncate tabular-nums opacity-85">
                              {clock(event.start)}
                              {of < 2 && ` to ${clock(event.end)}`}
                            </span>
                          )}
                          {height > 88 && event.people && (
                            <span className="mt-auto pb-0.5">
                              <AvatarStack names={event.people} />
                            </span>
                          )}
                          {onChange && (
                            <span aria-hidden className="absolute inset-x-0 bottom-0 flex h-1.5 cursor-ns-resize justify-center">
                              <span className="h-[3px] w-5 rounded-full bg-current opacity-0 transition-opacity group-hover/event:opacity-40" />
                            </span>
                          )}
                        </span>
                      </button>
                    )
                  })}
                {d === today && minutesOf(now) > first * 60 && minutesOf(now) < last * 60 && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 z-20 h-[1.5px] -translate-y-1/2 bg-red-500 before:absolute before:-top-[2.75px] before:-left-[3.5px] before:size-[7px] before:rounded-full before:bg-red-500"
                    style={{ top: y(minutesOf(now)) }}
                  />
                )}
              </div>
            ))}
          </div>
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
  const weeks = Math.ceil((daysBetween(first, month) - month.getDate() + 1 + new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()) / 7)
  return (
    <div className={cn("@container flex w-full flex-col overflow-y-auto bg-card text-xs", className)}>
      <div className="grid grid-cols-7 border-b border-border/70 text-muted-foreground">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className="px-2.5 py-2.5 @max-lg:px-0 @max-lg:text-center">
            {addDays(first, i).toLocaleDateString("en-US", { weekday: "short" })}
          </span>
        ))}
      </div>
      <div className="grid flex-1 auto-rows-fr grid-cols-7">
        {Array.from({ length: weeks * 7 }, (_, i) => {
          const day = addDays(first, i)
          const list = events.filter((event) => sameDay(event.start, day)).sort((a, b) => +a.start - +b.start)
          return (
            <div
              key={i}
              className={cn(
                "min-h-20 min-w-0 border-border/60 p-1.5 not-nth-[7n]:border-r @max-lg:min-h-14 @max-lg:p-1",
                i < (weeks - 1) * 7 && "border-b",
                day.getMonth() !== month.getMonth() && "bg-muted/30 text-muted-foreground"
              )}
            >
              <button
                type="button"
                aria-label={`${day.toLocaleDateString("en-US", { month: "long", day: "numeric" })}${list.length ? `, ${list.length} ${list.length === 1 ? "event" : "events"}` : ""}`}
                onClick={() => onPickDay?.(day)}
                className={cn(
                  "mb-1 flex size-6 items-center justify-center rounded-full font-medium tabular-nums outline-none transition-colors hover:bg-muted @max-lg:mx-auto focus-visible:ring-2 focus-visible:ring-ring",
                  sameDay(day, today) && "bg-brand-600 text-white hover:bg-brand-600"
                )}
              >
                {day.getDate()}
              </button>
              {/* Narrow calendars show a dot per event, and a tap on the day opens it. */}
              <div aria-hidden className="flex justify-center gap-0.5 @lg:hidden">
                {list.slice(0, 4).map((event) => (
                  <span key={event.id} className={cn("size-1.5 rounded-full", tones[event.tone ?? "blue"].solid)} />
                ))}
              </div>
              <div className="space-y-0.5 @max-lg:hidden">
                {list.slice(0, list.length > 3 ? 2 : 3).map((event) => (
                  <button
                    key={event.id}
                    type="button"
                    aria-pressed={selected === event.id}
                    onClick={() => onSelect?.(event)}
                    className={cn(
                      "flex w-full items-center gap-1 rounded-[min(5px,var(--radius,5px))] px-1.5 text-left leading-5 font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      tones[event.tone ?? "blue"].soft,
                      selected === event.id && "shadow-[inset_0_0_0_1.5px_currentColor]"
                    )}
                  >
                    <span className="truncate">{event.title}</span>
                    {/* Something that takes the whole day has no time to show. */}
                    {event.end.getTime() - event.start.getTime() < 23 * 36e5 && (
                      <span className="ml-auto font-normal whitespace-nowrap tabular-nums opacity-85 @max-3xl:hidden">{clock(event.start)}</span>
                    )}
                  </button>
                ))}
                {list.length > 3 && (
                  <button
                    type="button"
                    onClick={() => onPickDay?.(day)}
                    className="rounded-sm px-1.5 leading-5 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {list.length - 2} more
                  </button>
                )}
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
  /** Turns on moving and resizing events. */ onChange?: (event: CalendarEvent, start: Date, end: Date) => void
  hours?: [number, number]
  loading?: boolean
  /** Buttons on the right of the toolbar. */ actions?: React.ReactNode
  className?: string
}

export function Calendar({
  events,
  defaultDate,
  defaultView = "Week",
  selected,
  onSelect,
  onCreate,
  onChange,
  hours,
  loading,
  actions,
  className,
}: CalendarProps) {
  const [date, setDate] = React.useState(() => defaultDate ?? new Date())
  const [view, setView] = React.useState(defaultView)
  const step = (n: number) => setDate(view === "Month" ? addMonths(date, n) : addDays(date, n * (view === "Week" ? 7 : 1)))
  const [now, setNow] = React.useState(() => new Date())
  React.useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(timer)
  }, [])
  const days = view === "Day" ? [date] : Array.from({ length: 7 }, (_, i) => addDays(startOfWeek(date), i))
  const count = events.filter((event) =>
    view === "Month"
      ? event.start.getMonth() === date.getMonth() && event.start.getFullYear() === date.getFullYear()
      : days.some((day) => sameDay(day, event.start))
  ).length
  const short = (day: Date) => day.toLocaleDateString("en-US", { month: "short" })
  const [from, to] = [days[0], days.at(-1)!]
  const title =
    view === "Week" && from.getMonth() !== to.getMonth()
      ? `${short(from)}${from.getFullYear() === to.getFullYear() ? "" : ` ${from.getFullYear()}`} to ${short(to)} ${to.getFullYear()}`
      : date.toLocaleDateString("en-US", { month: "long", year: "numeric", ...(view === "Day" ? { day: "numeric", weekday: "short" } : {}) })
  return (
    <section aria-label="Calendar" className={cn("flex w-full min-w-0 flex-col bg-card text-[13px]", className)}>
      <header className="flex flex-wrap items-center gap-2 border-b border-border/70 p-3">
        <div className="mr-auto min-w-0 pl-1">
          <h2 aria-live="polite" className="truncate text-[15px] leading-5 font-semibold tracking-[-0.01em]">
            {title}
          </h2>
          <p className="text-xs text-muted-foreground tabular-nums">
            {loading ? "Loading events" : count === 0 ? "Nothing planned yet" : `${count} ${count === 1 ? "event" : "events"}`}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <SwankButton variant="ghost" size="icon-sm" aria-label="Previous" onClick={() => step(-1)}>
            <ChevronLeft />
          </SwankButton>
          <SwankButton size="sm" onClick={() => setDate(new Date())}>
            Today
          </SwankButton>
          <SwankButton variant="ghost" size="icon-sm" aria-label="Next" onClick={() => step(1)}>
            <ChevronRight />
          </SwankButton>
        </div>
        <div className="flex items-center gap-2">
          <SegmentedControl label="View" options={["Day", "Week", "Month"]} value={view} onValueChange={setView} />
          {actions}
        </div>
      </header>
      {view === "Month" ? (
        <CalendarMonth
          className="min-h-0 flex-1"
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
          onChange={onChange}
          now={now}
          loading={loading}
          hours={hours}
        />
      )}
    </section>
  )
}
