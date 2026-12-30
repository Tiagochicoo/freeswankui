"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { addDays, addMonths, clampDate, daysBetween, MonthGrid, sameDay } from "@/components/swank/month-grid"
import { aim, floating } from "@/components/swank/popover"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type DateRange = { start: Date; end: Date }
export type Comparison = "Off" | "Previous period" | "Previous year"

export type DateRangePickerProps = {
  value: DateRange
  onValueChange: (value: DateRange, comparison: Comparison) => void
  /** The first day that can be chosen. */
  min?: Date
  /** The last day that can be chosen. */
  max?: Date
  className?: string
}

const presets: [string, (today: Date) => DateRange][] = [
  ["Today", (today) => ({ start: today, end: today })],
  ["Last 7 days", (today) => ({ start: addDays(today, -6), end: today })],
  ["Last 30 days", (today) => ({ start: addDays(today, -29), end: today })],
  ["This month", (today) => ({ start: new Date(today.getFullYear(), today.getMonth(), 1), end: today })],
  [
    "Last month",
    (today) => ({ start: new Date(today.getFullYear(), today.getMonth() - 1, 1), end: new Date(today.getFullYear(), today.getMonth(), 0) }),
  ],
  ["Year to date", (today) => ({ start: new Date(today.getFullYear(), 0, 1), end: today })],
]
export const formatRange = ({ start, end }: DateRange) => {
  const short = (date: Date) => date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  const from = start.getFullYear() === end.getFullYear() ? short(start) : `${short(start)}, ${start.getFullYear()}`
  return sameDay(start, end) ? `${short(start)}, ${end.getFullYear()}` : `${from} to ${short(end)}, ${end.getFullYear()}`
}

/** The calendar panel on its own. DateRangePicker puts it behind a button. */
export function DateRangePanel({
  value,
  onApply,
  onCancel,
  min,
  max,
  className,
}: {
  value: DateRange
  onApply: (value: DateRange, comparison: Comparison) => void
  onCancel?: () => void
  min?: Date
  max?: Date
  className?: string
}) {
  const [draft, setDraft] = React.useState(value)
  const [anchor, setAnchor] = React.useState<Date>()
  const [month, setMonth] = React.useState(() => addMonths(value.end, -1))
  // A new number puts both months back on their days.
  const [round, setRound] = React.useState(0)
  const [preset, setPreset] = React.useState<string>()
  const [comparison, setComparison] = React.useState<Comparison>("Off")
  const span = (a: Date, b: Date) => (daysBetween(a, b) < 0 ? { start: b, end: a } : { start: a, end: b })
  const select = (date: Date) => {
    setDraft(anchor ? span(anchor, date) : { start: date, end: date })
    setAnchor(anchor ? undefined : date)
    setPreset(undefined)
  }
  const today = new Date()
  // Two presets can cover the same days, so the one that was pressed wins.
  const current =
    preset ??
    presets.find(([, make]) => {
      const range = make(today)
      return !anchor && sameDay(range.start, draft.start) && sameDay(range.end, draft.end)
    })?.[0]
  const shared = { min, max, range: draft, onSelect: select, onHover: (date: Date) => anchor && setDraft(span(anchor, date)) }
  // The left month stops one before the last, and the right one starts one after the first.
  const leftMax = max && new Date(max.getFullYear(), max.getMonth(), 0)
  const rightMin = min && new Date(min.getFullYear(), min.getMonth() + 1, 1)
  return (
    <div className={cn("w-fit max-w-full min-w-0 overflow-hidden rounded-xl bg-popover text-[13px] text-popover-foreground max-sm:w-72 max-sm:pointer-coarse:w-78", className)}>
      <div className="flex max-sm:flex-col">
        <ul className="shrink-0 space-y-px border-foreground/8 p-2 max-sm:flex max-sm:gap-1 max-sm:overflow-x-auto max-sm:border-b max-sm:[scrollbar-width:none] sm:w-34 sm:border-r">
          {presets.map(([name, make]) => {
            const whole = make(today)
            const outside = Boolean((min && daysBetween(min, whole.end) < 0) || (max && daysBetween(whole.start, max) < 0))
            const range = outside ? whole : { start: clampDate(whole.start, min, max), end: clampDate(whole.end, min, max) }
            const active = name === current
            return (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={active}
                  disabled={outside}
                  onClick={() => {
                    setDraft(range)
                    setPreset(name)
                    setAnchor(undefined)
                    setMonth(addMonths(range.end, -1))
                    setRound(round + 1)
                  }}
                  className={cn(
                    "h-8 w-full cursor-pointer rounded-lg px-2.5 text-left whitespace-nowrap disabled:pointer-events-none disabled:opacity-45 pointer-coarse:h-10 text-muted-foreground transition-colors outline-none hover:bg-foreground/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                    active && "bg-foreground/7 font-medium text-foreground"
                  )}
                >
                  {name}
                </button>
              </li>
            )
          })}
        </ul>
        <div className="flex justify-center gap-6 p-3">
          <MonthGrid {...shared} key={`a${round}`} max={leftMax} month={month} onMonthChange={setMonth} next={false} className="max-sm:hidden" />
          <MonthGrid {...shared} key={`b${round}`} min={rightMin} month={addMonths(month, 1)} onMonthChange={(next) => setMonth(addMonths(next, -1))} previous={false} className="max-sm:hidden" />
          {/* One month on a phone, with both arrows. */}
          <MonthGrid {...shared} key={`c${round}`} month={addMonths(month, 1)} onMonthChange={(next) => setMonth(addMonths(next, -1))} className="sm:hidden" />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-foreground/8 bg-muted/40 p-3">
        <span aria-live="polite" className="font-medium">
          {formatRange(draft)}
        </span>
        <span className="text-muted-foreground tabular-nums">{daysBetween(draft.start, draft.end) + 1} {sameDay(draft.start, draft.end) ? "day" : "days"}</span>
        <div className="ml-auto flex flex-wrap items-center gap-2 max-sm:w-full max-sm:[&>button]:flex-1">
          <SegmentedControl
            label="Compare with"
            options={["Off", "Previous period", "Previous year"]}
            value={comparison}
            onValueChange={setComparison}
            className="max-sm:w-full max-sm:[&>label]:flex-1 max-sm:[&>label]:px-1"
          />
          {onCancel && <SwankButton onClick={onCancel}>Cancel</SwankButton>}
          <SwankButton variant="primary" onClick={() => onApply(draft, comparison)}>
            Apply
          </SwankButton>
        </div>
      </div>
    </div>
  )
}

export function DateRangePicker({ value, onValueChange, min, max, className }: DateRangePickerProps) {
  const id = React.useId()
  const panel = React.useRef<HTMLDivElement>(null)
  const close = () => panel.current?.hidePopover()
  return (
    <>
      <SwankButton popoverTarget={id} aria-haspopup="dialog" className={cn("tabular-nums", className)}>
        <CalendarIcon className="text-muted-foreground" />
        {formatRange(value)}
      </SwankButton>
      <div
        ref={panel}
        id={id}
        popover="auto"
        role="dialog"
        aria-label="Date range"
        onToggle={(event) => event.newState === "open" && aim(event.currentTarget)}
        className={cn(floating("bottom-end"), "max-h-[85dvh] overflow-auto")}
      >
        <DateRangePanel
          key={value.start.getTime() + value.end.getTime()}
          value={value}
          min={min}
          max={max}
          onCancel={close}
          onApply={(range, comparison) => {
            onValueChange(range, comparison)
            close()
          }}
        />
      </div>
    </>
  )
}
