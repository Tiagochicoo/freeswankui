"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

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
  className?: string
}

/** Arrow keys move by day and week, Page Up and Page Down by month. */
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
  className,
}: MonthGridProps) {
  const grid = React.useRef<HTMLDivElement>(null)
  const [focus, setFocus] = React.useState<Date>()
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

  const move = (date: Date) => {
    if (!inMonth(date)) onMonthChange(date)
    setFocus(date)
  }
  return (
    <div className={cn("w-60 text-[13px]", className)}>
      <div className="mb-2 flex h-7 items-center justify-between">
        <SwankButton
          variant="ghost"
          size="icon-sm"
          aria-label="Previous month"
          className={cn(!previous && "invisible")}
          onClick={() => onMonthChange(addMonths(first, -1))}
        >
          <ChevronLeft />
        </SwankButton>
        <span aria-live="polite" className="font-semibold">
          {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </span>
        <SwankButton
          variant="ghost"
          size="icon-sm"
          aria-label="Next month"
          className={cn(!next && "invisible")}
          onClick={() => onMonthChange(addMonths(first, 1))}
        >
          <ChevronRight />
        </SwankButton>
      </div>
      <div
        ref={grid}
        role="grid"
        aria-label={month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        onKeyDown={(event) => {
          const moves: Record<string, Date> = {
            ArrowLeft: addDays(stop, -1),
            ArrowRight: addDays(stop, 1),
            ArrowUp: addDays(stop, -7),
            ArrowDown: addDays(stop, 7),
            PageUp: addMonths(stop, -1),
            PageDown: addMonths(stop, 1),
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
            {week.map((date) => {
              if (!inMonth(date)) return <span key={date.getTime()} role="gridcell" className="h-8" />
              const edge = sameDay(date, selected) || sameDay(date, range?.start) || sameDay(date, range?.end)
              const inside = range && daysBetween(range.start, date) >= 0 && daysBetween(date, range.end) >= 0
              return (
                <span
                  key={date.getTime()}
                  role="gridcell"
                  aria-selected={edge || inside}
                  className={cn(
                    "py-px",
                    inside && "bg-muted",
                    sameDay(date, range?.start) && "rounded-l-lg",
                    sameDay(date, range?.end) && "rounded-r-lg"
                  )}
                >
                  <button
                    type="button"
                    tabIndex={sameDay(date, stop) ? 0 : -1}
                    disabled={off(date)}
                    aria-label={date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                    aria-current={sameDay(date, today) ? "date" : undefined}
                    onClick={() => onSelect(date)}
                    onPointerEnter={() => onHover?.(date)}
                    className={cn(
                      "relative flex h-7.5 w-full items-center justify-center rounded-lg tabular-nums outline-none hover:bg-foreground/8 focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:text-muted-foreground/50 disabled:line-through",
                      edge && "bg-primary font-medium text-primary-foreground hover:bg-primary",
                      sameDay(date, today) && "after:absolute after:bottom-1 after:size-1 after:rounded-full after:bg-current"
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
  )
}
