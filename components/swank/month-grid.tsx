"use client"

import * as React from "react"
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

const dayMs = 86_400_000
export const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
export const addMonths = (date: Date, months: number) =>
  new Date(
    date.getFullYear(),
    date.getMonth() + months,
    Math.min(date.getDate(), new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate())
  )
export const sameDay = (a?: Date, b?: Date) => Boolean(a && b && a.toDateString() === b.toDateString())
export const daysBetween = (a: Date, b: Date) =>
  Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / dayMs)

/** The same day, or the nearest one inside the limits. */
export const clampDate = (date: Date, min?: Date, max?: Date) =>
  min && daysBetween(min, date) < 0 ? min : max && daysBetween(date, max) < 0 ? max : date

export type MonthGridProps = {
  /** Any day in the month to show. */
  month: Date
  onMonthChange: (month: Date) => void
  selected?: Date
  /** Shades every day from start to end. */
  range?: { start: Date; end: Date }
  onSelect: (date: Date) => void
  onHover?: (date: Date) => void
  min?: Date
  max?: Date
  disabled?: (date: Date) => boolean
  /** 0 is Sunday, 1 is Monday. */
  weekStart?: 0 | 1
  previous?: boolean
  next?: boolean
  /** What shows first. "years" saves a press when the day is far away, such as a birth date. */
  openTo?: "days" | "years"
  /** Puts the keyboard on the chosen day right away. */
  autoFocus?: boolean
  className?: string
}

const cell =
  "relative flex w-full before:absolute before:inset-x-0 before:-inset-y-px cursor-pointer items-center justify-center rounded-lg tabular-nums transition-colors duration-100 hover:bg-foreground/8 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring aria-disabled:cursor-default aria-disabled:text-muted-foreground/45 aria-disabled:hover:bg-transparent"
const chosen =
  "bg-primary bg-linear-to-b from-white/13 to-white/0 font-medium text-primary-foreground shadow-[0_1px_3px_rgb(0_0_0/0.25)] hover:bg-primary dark:from-white/70"
const now = "font-semibold after:absolute after:bottom-[3px] after:h-0.5 after:w-2.5 after:rounded-full after:bg-blue-500"

/** Arrow keys move by day and week, Page Up and Page Down by month, and by year with Shift. The title opens a list of years and months. */
export function MonthGrid({
  month,
  onMonthChange,
  selected,
  range,
  onSelect,
  onHover,
  min,
  max,
  disabled,
  weekStart = 1,
  previous = true,
  next = true,
  openTo = "days",
  autoFocus,
  className,
}: MonthGridProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const grid = React.useRef<HTMLDivElement>(null)
  const [focus, setFocus] = React.useState<Date>()
  const [choosing, setChoosing] = React.useState(openTo === "years")
  // Where the keyboard goes after the view changed.
  const [target, setTarget] = React.useState<{ part: "days" | "years" | "months" }>()
  const first = new Date(month.getFullYear(), month.getMonth(), 1)
  const start = addDays(first, -((first.getDay() - weekStart + 7) % 7))
  const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(start, w * 7 + d)))
  const inMonth = (date?: Date) => Boolean(date && date.getMonth() === month.getMonth() && date.getFullYear() === month.getFullYear())
  const today = new Date()
  const stop = [focus, selected, today].find(inMonth) ?? first
  const off = (date: Date) => Boolean((min && daysBetween(min, date) < 0) || (max && daysBetween(date, max) < 0) || disabled?.(date))

  React.useEffect(() => {
    if (focus) grid.current?.querySelector<HTMLElement>("[tabindex='0']")?.focus()
  }, [focus])

  React.useEffect(() => {
    const part = target?.part ?? (autoFocus ? openTo : undefined)
    if (part) root.current?.querySelector<HTMLElement>(`[data-part=${part}] [tabindex='0']`)?.focus({ preventScroll: true })
  }, [target, autoFocus, openTo])

  const move = (to: Date) => {
    const date = clampDate(to, min, max)
    if (!inMonth(date)) onMonthChange(date)
    setFocus(date)
  }
  // While the years are open, the arrows go by year.
  const step = choosing ? 12 : 1
  const open = (by: number) => {
    const to = addMonths(first, by)
    return by < 0 ? !min || daysBetween(min, addMonths(to, 1)) > 0 : !max || daysBetween(to, max) >= 0
  }
  const go = (by: number) => {
    if (open(by)) onMonthChange(addMonths(first, by))
    else if (Math.abs(by) > 1 && open(Math.sign(by))) onMonthChange(clampDate(addMonths(first, by), min, max))
  }
  const arrow = (by: number, shown: boolean) => (
    <SwankButton
      variant="ghost"
      size="icon-sm"
      aria-label={`${by < 0 ? "Previous" : "Next"} ${choosing ? "year" : "month"}`}
      aria-disabled={!open(Math.sign(by)) || undefined}
      className={cn("aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:bg-transparent", !shown && "invisible")}
      onClick={() => go(by)}
    >
      {by < 0 ? <ChevronLeft /> : <ChevronRight />}
    </SwankButton>
  )
  return (
    <div
      ref={root}
      className={cn("w-63 max-w-full text-[13px] max-sm:pointer-coarse:w-72", className)}
      onKeyDown={(event) => {
        // From the header. The days and the years answer these keys themselves.
        if (event.defaultPrevented || (event.key !== "PageUp" && event.key !== "PageDown")) return
        event.preventDefault()
        go((event.key === "PageUp" ? -1 : 1) * (event.shiftKey ? 12 : step))
      }}
    >
      <div className="mb-2 flex h-7 items-center justify-between">
        {arrow(-step, previous)}
        <SwankButton
          variant="ghost"
          size="sm"
          aria-expanded={choosing}
          title="Choose a month and year"
          className="gap-1 pr-1.5 pl-2 text-[13px] font-semibold text-foreground tabular-nums aria-expanded:bg-foreground/[0.055] dark:aria-expanded:bg-white/9"
          onClick={() => {
            setChoosing(!choosing)
            setTarget({ part: choosing ? "days" : "years" })
          }}
        >
          <span aria-live="polite">{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
          <ChevronDown aria-hidden className={cn("text-muted-foreground transition-[rotate] duration-200 motion-reduce:transition-none", choosing && "rotate-180")} />
        </SwankButton>
        {arrow(step, next)}
      </div>
      <div className="relative">
        {choosing && (
          <YearsAndMonths
            month={month}
            min={min}
            max={max}
            onYear={(date) => {
              onMonthChange(date)
              setTarget({ part: "months" })
            }}
            onMonth={(date) => {
              onMonthChange(date)
              setFocus(undefined)
              setChoosing(false)
              setTarget({ part: "days" })
            }}
            onCancel={() => {
              setChoosing(false)
              setTarget({ part: "days" })
            }}
          />
        )}
        <div
          ref={grid}
          data-part="days"
          // The hidden days keep the height, so nothing around the calendar jumps.
          className={cn(choosing && "invisible")}
          role="grid"
          aria-label={month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          onKeyDown={(event) => {
            const moves: Record<string, Date> = {
              ArrowLeft: addDays(stop, -1),
              ArrowRight: addDays(stop, 1),
              ArrowUp: addDays(stop, -7),
              ArrowDown: addDays(stop, 7),
              Home: addDays(stop, -((stop.getDay() - weekStart + 7) % 7)),
              End: addDays(stop, 6 - ((stop.getDay() - weekStart + 7) % 7)),
              PageUp: addMonths(stop, event.shiftKey ? -12 : -1),
              PageDown: addMonths(stop, event.shiftKey ? 12 : 1),
            }
            if (!(event.key in moves)) return
            event.preventDefault()
            move(moves[event.key])
          }}
        >
          <div role="row" className="grid grid-cols-7 pb-1 text-center text-[11px] text-muted-foreground">
            {weeks[0].map((date) => (
              <span key={date.getDay()} role="columnheader" aria-label={date.toLocaleDateString("en-US", { weekday: "long" })}>
                {date.toLocaleDateString("en-US", { weekday: "short" }).slice(0, 2)}
              </span>
            ))}
          </div>
          {weeks.map((week) => (
            <div key={week[0].getTime()} role="row" className="grid grid-cols-7">
              {week.map((date, column) => {
                if (!inMonth(date)) return <span key={date.getTime()} role="gridcell" className="h-8 pointer-coarse:h-10" />
                const edge = sameDay(date, selected) || sameDay(date, range?.start) || sameDay(date, range?.end)
                const inside = range && daysBetween(range.start, date) >= 0 && daysBetween(date, range.end) >= 0
                return (
                  <span
                    key={date.getTime()}
                    role="gridcell"
                    aria-selected={edge || inside}
                    className={cn(
                      "py-px",
                      inside && "bg-foreground/6 bg-clip-content dark:bg-white/9",
                      // The band is rounded wherever it starts or stops, also at the end of a week or a month.
                      (sameDay(date, range?.start) || column === 0 || date.getDate() === 1) && "rounded-l-lg",
                      (sameDay(date, range?.end) || column === 6 || !inMonth(addDays(date, 1))) && "rounded-r-lg"
                    )}
                  >
                    <button
                      type="button"
                      tabIndex={sameDay(date, stop) ? 0 : -1}
                      aria-disabled={off(date) || undefined}
                      aria-label={date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                      aria-current={sameDay(date, today) ? "date" : undefined}
                      onClick={() => {
                        if (off(date)) return
                        setFocus(undefined)
                        onSelect(date)
                      }}
                      onPointerEnter={() => onHover?.(date)}
                      className={cn(
                        cell,
                        "h-7.5 pointer-coarse:h-9.5",
                        edge && chosen,
                        sameDay(date, today) && now
                      )}
                    >
                      {date.getDate()}
                    </button>
                  </span>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Every year in a short scroll, with the twelve months under it. */
function YearsAndMonths({
  month,
  min,
  max,
  onYear,
  onMonth,
  onCancel,
}: {
  month: Date
  min?: Date
  max?: Date
  onYear: (month: Date) => void
  onMonth: (month: Date) => void
  onCancel: () => void
}) {
  const list = React.useRef<HTMLDivElement>(null)
  const typed = React.useRef({ text: "", at: 0 })
  const today = new Date()
  const year = month.getFullYear()
  const from = Math.min(year, min?.getFullYear() ?? today.getFullYear() - 120)
  const to = Math.max(year, max?.getFullYear() ?? today.getFullYear() + 30)
  const [stop, setStop] = React.useState({ year, month: month.getMonth() })
  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i)
  const offYear = (value: number) => Boolean((min && value < min.getFullYear()) || (max && value > max.getFullYear()))
  const offMonth = (value: number) =>
    Boolean((min && daysBetween(min, new Date(year, value + 1, 0)) < 0) || (max && daysBetween(new Date(year, value, 1), max) < 0))
  const currentYear = Math.min(to, Math.max(from, stop.year))

  // The arrows in the header change the year from outside.
  const [shown, setShown] = React.useState(month)
  if (shown.getFullYear() !== year || shown.getMonth() !== month.getMonth()) {
    setShown(month)
    setStop({ year, month: month.getMonth() })
  }

  const reveal = (value: number, center: boolean) => {
    const box = list.current
    const item = box?.querySelector<HTMLElement>(`[data-year="${value}"]`)
    if (!box || !item) return
    const top = item.offsetTop
    if (center) box.scrollTop = top - (box.clientHeight - item.offsetHeight) / 2
    else if (top < box.scrollTop + 12) box.scrollTop = top - 12
    else if (top + item.offsetHeight > box.scrollTop + box.clientHeight - 12) box.scrollTop = top + item.offsetHeight - box.clientHeight + 12
  }
  const started = React.useRef(false)
  React.useLayoutEffect(() => {
    reveal(year, !started.current)
    started.current = true
  }, [year])

  const focusYear = (value: number) => {
    const next = Math.min(to, Math.max(from, value))
    setStop({ ...stop, year: next })
    reveal(next, false)
    list.current?.querySelector<HTMLElement>(`[data-year="${next}"]`)?.focus({ preventScroll: true })
  }
  const escape = (event: React.KeyboardEvent) => {
    if (event.key !== "Escape") return
    // Back to the days first. A second Escape closes the popup around it.
    event.preventDefault()
    event.stopPropagation()
    onCancel()
  }
  return (
    <div className="absolute inset-0 z-10 flex flex-col" onKeyDown={escape}>
      <div
        ref={list}
        role="listbox"
        aria-label="Year"
        data-part="years"
        className="relative -mx-1 grid min-h-0 flex-1 grid-cols-4 content-start gap-x-1 gap-y-px overflow-y-auto overscroll-contain px-1 py-1.5 [scrollbar-width:none] [mask-image:linear-gradient(transparent,#000_14px,#000_calc(100%-14px),transparent)]"
        onKeyDown={(event) => {
          const moves: Record<string, number> = {
            ArrowLeft: currentYear - 1,
            ArrowRight: currentYear + 1,
            ArrowUp: currentYear - 4,
            ArrowDown: currentYear + 4,
            PageUp: currentYear - 20,
            PageDown: currentYear + 20,
            Home: from,
            End: to,
          }
          if (event.key in moves) {
            event.preventDefault()
            focusYear(moves[event.key])
          } else if (/^\d$/.test(event.key) && !event.metaKey && !event.ctrlKey && !event.altKey) {
            event.preventDefault()
            const fresh = event.timeStamp - typed.current.at > 1500 || typed.current.text.length > 3
            typed.current = { text: (fresh ? "" : typed.current.text) + event.key, at: event.timeStamp }
            const match = years.find((value) => String(value).startsWith(typed.current.text) && !offYear(value))
            if (match) focusYear(match)
          }
        }}
      >
        {years.map((value) => (
          <button
            key={value}
            type="button"
            role="option"
            data-year={value}
            aria-selected={value === year}
            aria-disabled={offYear(value) || undefined}
            aria-current={value === today.getFullYear() ? "date" : undefined}
            tabIndex={value === currentYear ? 0 : -1}
            onClick={() => !offYear(value) && onYear(clampDate(new Date(value, month.getMonth(), 1), min, max))}
            className={cn(cell, "h-7.5 pointer-coarse:h-10", value === year && chosen, value === today.getFullYear() && now)}
          >
            {value}
          </button>
        ))}
      </div>
      <div
        role="listbox"
        aria-label="Month"
        aria-orientation="horizontal"
        data-part="months"
        className="grid shrink-0 grid-cols-6 gap-1 border-t border-foreground/8 pt-2"
        onKeyDown={(event) => {
          const moves: Record<string, number> = {
            ArrowLeft: stop.month - 1,
            ArrowRight: stop.month + 1,
            ArrowUp: stop.month - 6,
            ArrowDown: stop.month + 6,
            Home: 0,
            End: 11,
          }
          if (!(event.key in moves)) return
          event.preventDefault()
          const next = moves[event.key]
          if (next < 0 || next > 11) return
          setStop({ ...stop, month: next })
          event.currentTarget.querySelectorAll("button")[next].focus()
        }}
      >
        {Array.from({ length: 12 }, (_, value) => {
          const date = new Date(year, value, 1)
          return (
            <button
              key={value}
              type="button"
              role="option"
              aria-selected={value === month.getMonth()}
              aria-label={date.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
              aria-disabled={offMonth(value) || undefined}
              tabIndex={value === stop.month ? 0 : -1}
              onClick={() => !offMonth(value) && onMonth(date)}
              className={cn(cell, "h-7.5 pointer-coarse:h-10", value === month.getMonth() && chosen)}
            >
              {date.toLocaleDateString("en-US", { month: "short" })}
            </button>
          )
        })}
      </div>
    </div>
  )
}
