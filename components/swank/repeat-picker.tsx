"use client"

import * as React from "react"
import { Minus, Plus, Repeat } from "lucide-react"

import { SwankButton } from "@/components/swank/button"

import { DatePicker } from "@/components/swank/date-picker"
import { MenuSelect } from "@/components/swank/menu-select"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type RepeatRule = {
  /** 2 with "week" means every other week. */
  every: number
  unit: "day" | "week" | "month" | "year"
  /** Days of the week for "week". 0 is Sunday. */
  days?: number[]
  /** For "month": the same date, or the same weekday such as the third Tuesday. */
  monthBy?: "date" | "weekday"
  /** The last day it may happen, or how many times. Neither means it never ends. */
  until?: Date
  count?: number
}

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
const dayCodes = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"]
const week = [1, 2, 3, 4, 5, 6, 0]
const ranks = ["first", "second", "third", "fourth", "last"]
const at = (date: Date, year = date.getFullYear(), month = date.getMonth(), day = date.getDate()) =>
  new Date(year, month, day, date.getHours(), date.getMinutes())
/** 0 to 3 for the first four of a weekday in its month, 4 for the last. */
const rankOf = (date: Date) => Math.min(4, Math.ceil(date.getDate() / 7) - 1)
const daysOf = (rule: RepeatRule, start: Date) => (rule.days?.length ? week.filter((day) => rule.days!.includes(day)) : [start.getDay()])

/** The next dates of a rule, starting with the first one on or after `start`. Months without the date are skipped. */
export function repeatDates(rule: RepeatRule, start: Date, most = 5): Date[] {
  const out: Date[] = []
  const limit = Math.min(most, rule.count ?? Infinity)
  const every = Math.max(1, Math.floor(rule.every) || 1)
  const last = rule.until && new Date(rule.until.getFullYear(), rule.until.getMonth(), rule.until.getDate(), 23, 59, 59)
  for (let turn = 0; out.length < limit && turn < 2000; turn++) {
    const step = turn * every
    const [year, month, day] = [start.getFullYear(), start.getMonth(), start.getDate()]
    let found: Date[] = []
    if (rule.unit === "day") found = [at(start, year, month, day + step)]
    else if (rule.unit === "week") {
      const monday = day - ((start.getDay() + 6) % 7) + step * 7
      found = daysOf(rule, start).map((one) => at(start, year, month, monday + ((one + 6) % 7)))
    } else if (rule.unit === "month" && rule.monthBy === "weekday") {
      const first = at(start, year, month + step, 1)
      const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
      const early = 1 + ((start.getDay() - first.getDay() + 7) % 7)
      const rank = rankOf(start)
      found = [at(first, undefined, undefined, rank < 4 ? early + rank * 7 : early + Math.floor((days - early) / 7) * 7)]
    } else {
      const date = rule.unit === "month" ? at(start, year, month + step) : at(start, year + step)
      // The 31st of a short month would spill into the next one.
      if (date.getDate() === day) found = [date]
    }
    for (const date of found) {
      if (date < start) continue
      if (last && date > last) return out
      if (out.length < limit) out.push(date)
    }
  }
  return out
}

const ordinal = (day: number) =>
  `${day}${day % 10 === 1 && day !== 11 ? "st" : day % 10 === 2 && day !== 12 ? "nd" : day % 10 === 3 && day !== 13 ? "rd" : "th"}`
const long = (date: Date) => date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })

/** The rule as a sentence, such as "Every 2 weeks on Monday and Thursday, 10 times". */
export function describeRepeat(rule: RepeatRule, start: Date) {
  const days = daysOf(rule, start)
  const workdays = days.length === 5 && !days.includes(0) && !days.includes(6)
  const base = rule.every > 1 ? `Every ${rule.every} ${rule.unit}s` : `Every ${rule.unit}`
  const where =
    rule.unit === "week"
      ? days.length === 7
        ? " on all days"
        : ` on ${workdays ? "weekdays" : new Intl.ListFormat("en").format(days.map((day) => dayNames[day]))}`
      : rule.unit === "month"
        ? rule.monthBy === "weekday"
          ? ` on the ${ranks[rankOf(start)]} ${dayNames[start.getDay()]}`
          : ` on the ${ordinal(start.getDate())}`
        : rule.unit === "year"
          ? ` on ${start.toLocaleDateString("en-US", { month: "long", day: "numeric" })}`
          : ""
  return base + where + (rule.count ? `, ${rule.count === 1 ? "once" : `${rule.count} times`}` : rule.until ? `, until ${long(rule.until)}` : "")
}

/** The rule in the format calendars share (RFC 5545), such as "FREQ=WEEKLY;INTERVAL=2;BYDAY=MO". */
export function toCalendarRule(rule: RepeatRule, start: Date) {
  const parts = [`FREQ=${{ day: "DAILY", week: "WEEKLY", month: "MONTHLY", year: "YEARLY" }[rule.unit]}`]
  if (rule.every > 1) parts.push(`INTERVAL=${rule.every}`)
  if (rule.unit === "week")
    parts.push(
      `BYDAY=${daysOf(rule, start)
        .map((day) => dayCodes[day])
        .join(",")}`
    )
  if (rule.unit === "month")
    parts.push(
      rule.monthBy === "weekday" ? `BYDAY=${rankOf(start) < 4 ? rankOf(start) + 1 : -1}${dayCodes[start.getDay()]}` : `BYMONTHDAY=${start.getDate()}`
    )
  if (rule.count) parts.push(`COUNT=${rule.count}`)
  else if (rule.until) {
    // A rule for a moment in time has to end at a moment too, in UTC.
    const end = new Date(rule.until.getFullYear(), rule.until.getMonth(), rule.until.getDate(), 23, 59, 59)
    parts.push(`UNTIL=${end.toISOString().replace(/[-:]|\.\d+/g, "")}`)
  }
  return parts.join(";")
}

export type RepeatPickerProps = {
  label: string
  /** The first time it happens. The weekday and the date come from it. */
  start: Date
  value: RepeatRule
  onValueChange: (value: RepeatRule) => void
  /** How many coming dates to show. */
  preview?: number
  className?: string
}

export function RepeatPicker({ label, start, value, onValueChange, preview = 4, className }: RepeatPickerProps) {
  const id = React.useId()
  const edit = (part: Partial<RepeatRule>) => onValueChange({ ...value, ...part })
  const days = daysOf(value, start)
  const ends = value.count ? "After" : value.until ? "On a day" : "Never"
  const dates = repeatDates(value, start, preview + 1)
  const row = "grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-3"
  return (
    <div
      role="group"
      aria-labelledby={`${id}-label`}
      className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <div className="space-y-4 p-4">
        <h3 id={`${id}-label`} className="text-sm font-semibold tracking-[-0.01em]">
          {label}
        </h3>
        <div className={row}>
          <span className="text-muted-foreground">Every</span>
          <span className="flex items-center gap-2">
            <span className="flex h-8 items-center rounded-lg bg-background shadow-[0_1px_2px_rgb(0_0_0/0.05)] ring-1 ring-border has-[input:focus]:ring-foreground/45 pointer-coarse:h-10 dark:bg-input/30">
              <SwankButton
                variant="ghost"
                size="icon-sm"
                aria-label="Less often"
                disabled={value.every >= 99}
                className="order-3 mr-0.5"
                onClick={() => edit({ every: value.every + 1 })}
              >
                <Plus />
              </SwankButton>
              <SwankButton
                variant="ghost"
                size="icon-sm"
                aria-label="More often"
                disabled={value.every <= 1}
                className="ml-0.5"
                onClick={() => edit({ every: value.every - 1 })}
              >
                <Minus />
              </SwankButton>
              <input
                aria-label={`How many ${value.unit}s between`}
                inputMode="numeric"
                value={value.every}
                onChange={(event) => edit({ every: Math.min(99, Math.max(1, Number(event.target.value.replace(/\D/g, "").slice(-2)) || 1)) })}
                className="order-2 w-7 bg-transparent text-center font-medium tabular-nums outline-none pointer-coarse:text-base"
              />
            </span>
            <MenuSelect
              label="Unit"
              value={value.unit}
              onValueChange={(unit) => edit({ unit })}
              options={(["day", "week", "month", "year"] as const).map((unit) => ({ value: unit, label: value.every > 1 ? `${unit}s` : unit }))}
            />
          </span>
        </div>
        {value.unit === "week" && (
          <div className={row}>
            <span className="text-muted-foreground">On</span>
            <span role="group" aria-label="Days of the week" className="flex justify-between gap-1 sm:justify-start sm:gap-1.5">
              {week.map((day) => {
                const on = days.includes(day)
                return (
                  <button
                    key={day}
                    type="button"
                    aria-pressed={on}
                    aria-label={dayNames[day]}
                    // One day always stays, or the rule would never happen.
                    onClick={() => (on && days.length === 1 ? undefined : edit({ days: on ? days.filter((one) => one !== day) : [...days, day] }))}
                    className={cn(
                      "flex aspect-square w-full max-w-8 cursor-pointer items-center justify-center rounded-full text-xs font-medium outline-none transition-[background-color,color,scale] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring active:scale-92 motion-reduce:transition-none sm:size-8",
                      on
                        ? "bg-primary text-primary-foreground"
                        : "bg-foreground/5 text-muted-foreground hover:bg-foreground/9 hover:text-foreground dark:bg-white/8"
                    )}
                  >
                    {dayNames[day][0]}
                  </button>
                )
              })}
            </span>
          </div>
        )}
        {value.unit === "month" && (
          <div className={row}>
            <span className="text-muted-foreground">On the</span>
            <SegmentedControl
              label="Day of the month"
              className="justify-self-start"
              value={value.monthBy ?? "date"}
              onValueChange={(monthBy) => edit({ monthBy })}
              options={[
                { value: "date", label: ordinal(start.getDate()) },
                { value: "weekday", label: `${ranks[rankOf(start)]} ${dayNames[start.getDay()]}` },
              ]}
            />
          </div>
        )}
        <div className={cn(row, "items-start")}>
          <span className="flex h-8 items-center text-muted-foreground">Ends</span>
          <span className="flex flex-wrap items-center gap-2">
            <SegmentedControl
              label="Ends"
              value={ends}
              options={["Never", "On a day", "After"] as const}
              onValueChange={(next) =>
                edit(
                  next === "Never"
                    ? { until: undefined, count: undefined }
                    : next === "After"
                      ? { until: undefined, count: 10 }
                      : { count: undefined, until: new Date(start.getFullYear(), start.getMonth() + 3, start.getDate()) }
                )
              }
            />
            {value.count !== undefined && (
              <label className="flex items-center gap-2 text-muted-foreground">
                <input
                  aria-label="Number of times"
                  inputMode="numeric"
                  value={value.count}
                  onChange={(event) => edit({ count: Math.min(999, Math.max(1, Number(event.target.value.replace(/\D/g, "")) || 1)) })}
                  className="h-8 w-12 rounded-lg bg-background text-center font-medium text-foreground tabular-nums ring-1 ring-border outline-none focus:ring-foreground/45 pointer-coarse:text-base dark:bg-input/30"
                />
                times
              </label>
            )}
          </span>
          {value.until && !value.count && (
            <DatePicker
              label="Last day"
              className="col-start-2 mt-3 max-w-56"
              min={start}
              value={value.until}
              onValueChange={(until) => edit({ until: until ?? start })}
            />
          )}
        </div>
      </div>
      <div className="border-t border-foreground/8 bg-muted/40 px-4 py-3.5">
        <p aria-live="polite" className="flex items-start gap-2 font-medium text-pretty">
          <Repeat aria-hidden className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
          {describeRepeat(value, start)}
        </p>
        <ol aria-label="Next dates" className="mt-2.5 flex flex-wrap gap-1.5 pl-5.5">
          {dates.slice(0, preview).map((date) => (
            <li
              key={date.getTime()}
              className="rounded-md bg-background px-2 py-1 text-xs text-muted-foreground tabular-nums ring-1 ring-border/70 transition-opacity duration-300 starting:opacity-0 dark:bg-white/5"
            >
              {date.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
                ...(date.getFullYear() !== start.getFullYear() && { year: "numeric" }),
              })}
            </li>
          ))}
          {dates.length > preview && <li className="px-1 py-1 text-xs text-muted-foreground">and so on</li>}
          {!dates.length && <li className="py-1 text-xs text-muted-foreground">No dates fit.</li>}
        </ol>
      </div>
    </div>
  )
}
