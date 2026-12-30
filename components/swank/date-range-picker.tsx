"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { addDays, addMonths, daysBetween, MonthGrid, sameDay } from "@/components/swank/month-grid"
import { floating } from "@/components/swank/popover"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type DateRange = { start: Date; end: Date }
export type Comparison = "Off" | "Previous period" | "Previous year"

export type DateRangePickerProps = {
  value: DateRange
  onValueChange: (value: DateRange, comparison: Comparison) => void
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
  return sameDay(start, end) ? `${short(start)}, ${end.getFullYear()}` : `${short(start)} to ${short(end)}, ${end.getFullYear()}`
}

/** The calendar panel on its own. DateRangePicker puts it behind a button. */
export function DateRangePanel({
  value,
  onApply,
  onCancel,
  className,
}: {
  value: DateRange
  onApply: (value: DateRange, comparison: Comparison) => void
  onCancel?: () => void
  className?: string
}) {
  const [draft, setDraft] = React.useState(value)
  const [anchor, setAnchor] = React.useState<Date>()
  const [month, setMonth] = React.useState(() => addMonths(value.end, -1))
  const [comparison, setComparison] = React.useState<Comparison>("Off")
  const span = (a: Date, b: Date) => (daysBetween(a, b) < 0 ? { start: b, end: a } : { start: a, end: b })
  const select = (date: Date) => {
    setDraft(anchor ? span(anchor, date) : { start: date, end: date })
    setAnchor(anchor ? undefined : date)
  }
  const today = new Date()
  const shared = { range: draft, onSelect: select, onHover: (date: Date) => anchor && setDraft(span(anchor, date)) }
  return (
    <div className={cn("w-fit max-w-full overflow-hidden rounded-xl bg-popover text-[13px] text-popover-foreground", className)}>
      <div className="flex max-sm:flex-col">
        <ul className="shrink-0 border-border/70 p-2 max-sm:flex max-sm:overflow-x-auto max-sm:border-b sm:w-32 sm:border-r">
          {presets.map(([name, make]) => {
            const range = make(today)
            const active = !anchor && sameDay(range.start, draft.start) && sameDay(range.end, draft.end)
            return (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setDraft(range)
                    setAnchor(undefined)
                    setMonth(addMonths(range.end, -1))
                  }}
                  className={cn(
                    "h-8 w-full rounded-lg px-2.5 text-left whitespace-nowrap outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                    active && "bg-muted font-medium"
                  )}
                >
                  {name}
                </button>
              </li>
            )
          })}
        </ul>
        <div className="flex gap-6 p-3">
          <MonthGrid {...shared} month={month} onMonthChange={setMonth} next={false} className="max-sm:hidden" />
          <MonthGrid {...shared} month={addMonths(month, 1)} onMonthChange={(next) => setMonth(addMonths(next, -1))} previous={false} />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-border/70 p-3">
        <span aria-live="polite" className="font-medium">
          {formatRange(draft)}
        </span>
        <span className="text-muted-foreground tabular-nums">{daysBetween(draft.start, draft.end) + 1} days</span>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <SegmentedControl
            label="Compare with"
            options={["Off", "Previous period", "Previous year"]}
            value={comparison}
            onValueChange={setComparison}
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

export function DateRangePicker({ value, onValueChange, className }: DateRangePickerProps) {
  const id = React.useId()
  const panel = React.useRef<HTMLDivElement>(null)
  const close = () => panel.current?.hidePopover()
  return (
    <>
      <SwankButton popoverTarget={id} aria-haspopup="dialog" className={className}>
        <CalendarIcon className="text-muted-foreground" />
        {formatRange(value)}
      </SwankButton>
      <div
        ref={panel}
        id={id}
        popover="auto"
        role="dialog"
        aria-label="Date range"
        className={cn(floating("bottom-end"), "max-w-[calc(100vw-1rem)] overflow-auto")}
      >
        <DateRangePanel
          key={value.start.getTime() + value.end.getTime()}
          value={value}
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
