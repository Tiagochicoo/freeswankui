"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { NumberInput } from "@/components/swank/number-input"
import { cn } from "@/lib/utils"

export type FareCalendarProps = {
  /** Lowest price for a day, by date, such as { "2026-05-04": 89 }. Days without a price can't be picked. */
  fares: Record<string, number>
  /** Prices for the way back. Uses `fares` when left out. */
  returnFares?: Record<string, number>
  /** The chosen days, as "2026-05-04". */
  value: { out?: string; back?: string }
  onValueChange: (value: { out?: string; back?: string }) => void
  /** The month to start with, such as "2026-05". Uses the month of the first price when left out. */
  month?: string
  /** Turns a price into text. */
  formatPrice?: (price: number) => string
  className?: string
}

const key = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
const read = (text: string) => {
  const [year, month, day = 1] = text.split("-").map(Number)
  return new Date(year, month - 1, day)
}
const nice = (text: string) => read(text).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })
const nightsBetween = (from: string, to: string) => Math.round((read(to).getTime() - read(from).getTime()) / 86400000)

export function FareCalendar({
  fares,
  returnFares = fares,
  value,
  onValueChange,
  month,
  formatPrice = (price) => `$${price}`,
  className,
}: FareCalendarProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const days = Object.keys(fares).sort()
  const [shift, setShift] = React.useState(0)
  const [over, setOver] = React.useState<string>()
  const [nights, setNights] = React.useState(7)
  const [cursor, setCursor] = React.useState(value.out ?? days[0])
  const first = read(month ?? days[0].slice(0, 7))
  const { out, back } = value
  const picking = out && !back
  const priceOf = (day: string) => (picking && day > out ? returnFares[day] : fares[day])
  const all = Object.values(fares).sort((a, b) => a - b)
  const [low, high] = [all[Math.floor(all.length * 0.2)], all[Math.floor(all.length * 0.75)]]
  const end = back ?? (picking && over && over > out ? over : undefined)
  const months = [0, 1].map((i) => new Date(first.getFullYear(), first.getMonth() + shift + i, 1))
  const pick = (day: string) => {
    setCursor(day)
    onValueChange(picking && day > out ? { out, back: day } : { out: day })
  }
  const show = (day: string) => {
    const at = read(day)
    const by = (at.getFullYear() - first.getFullYear()) * 12 + at.getMonth() - first.getMonth()
    if (by < shift || by > shift + 1) setShift(by)
  }
  const cheapest = () => {
    const trips = days.flatMap((day) => {
      const home = read(day)
      home.setDate(home.getDate() + nights)
      const last = key(home)
      return returnFares[last] === undefined ? [] : [{ out: day, back: last, price: fares[day] + returnFares[last] }]
    })
    const best = trips.sort((a, b) => a.price - b.price)[0]
    if (!best) return
    onValueChange({ out: best.out, back: best.back })
    setCursor(best.out)
    show(best.out)
  }
  const move = (event: React.KeyboardEvent, day: string) => {
    const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key]
    if (!by) return
    event.preventDefault()
    const next = read(day)
    next.setDate(next.getDate() + by)
    const text = key(next)
    if (fares[text] === undefined) return
    setCursor(text)
    show(text)
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-day="${text}"]`)?.focus())
  }
  const total = (out ? fares[out] : 0) + (back ? returnFares[back] : 0)
  return (
    <div ref={root} className={cn("@container w-full text-[13px]", className)}>
      <div className="relative grid gap-x-8 gap-y-6 @xl:grid-cols-2" onPointerLeave={() => setOver(undefined)}>
        <div className="absolute inset-x-0 top-0 flex justify-between">
          <IconButton small label="Earlier months" onClick={() => setShift(shift - 1)} disabled={key(months[0]) <= days[0]}>
            <ChevronLeft />
          </IconButton>
          <IconButton
            small
            label="Later months"
            onClick={() => setShift(shift + 1)}
            disabled={key(new Date(months[1].getFullYear(), months[1].getMonth() + 1, 1)) > days.at(-1)!}
          >
            <ChevronRight />
          </IconButton>
        </div>
        {months.map((start, m) => {
          const blank = (start.getDay() + 6) % 7
          const length = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate()
          return (
            <section key={m} aria-label={start.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}>
              <h4 className="mb-3 text-center leading-7 font-semibold">{start.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</h4>
              <div className="grid grid-cols-7 gap-y-1">
                {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => (
                  <span key={day} aria-hidden className="pb-1 text-center text-xs text-muted-foreground">
                    {day}
                  </span>
                ))}
                {Array.from({ length }, (_, i) => {
                  const day = key(new Date(start.getFullYear(), start.getMonth(), i + 1))
                  const price = priceOf(day)
                  const edge = day === out || day === back
                  const inside = out && end && day > out && day < end
                  return (
                    <button
                      key={day}
                      type="button"
                      data-day={day}
                      disabled={price === undefined}
                      tabIndex={day === cursor ? 0 : -1}
                      aria-pressed={edge}
                      aria-label={`${nice(day)}, ${price === undefined ? "no flights" : formatPrice(price)}`}
                      style={i === 0 ? { gridColumnStart: blank + 1 } : undefined}
                      onClick={() => pick(day)}
                      onKeyDown={(event) => move(event, day)}
                      onPointerEnter={() => setOver(day)}
                      onFocus={() => setOver(day)}
                      className={cn(
                        "relative flex h-12 min-w-0 cursor-pointer flex-col items-center justify-center rounded-lg outline-none transition-colors duration-100 focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:opacity-35",
                        inside && "rounded-none bg-brand-500/10",
                        end && end !== out && day === out && "rounded-r-none",
                        day === end && "rounded-l-none bg-brand-500/20",
                        edge ? "bg-brand-600 text-white dark:bg-brand-500" : price !== undefined && !inside && day !== end && "hover:bg-muted"
                      )}
                    >
                      <span className="font-medium tabular-nums">{i + 1}</span>
                      {price !== undefined && (
                        <span
                          className={cn(
                            "text-[11px] leading-4 tabular-nums",
                            edge
                              ? "text-white/90"
                              : price <= low
                                ? "font-semibold text-emerald-700 dark:text-emerald-400"
                                : price >= high
                                  ? "text-red-700 dark:text-red-400"
                                  : "text-muted-foreground"
                          )}
                        >
                          {formatPrice(price)}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border/70 pt-4">
        <div aria-live="polite" className="min-w-0">
          <p className="font-medium">
            {out ? nice(out) : "Pick a day to leave"}
            {out && <span className="text-muted-foreground"> {back ? "to" : "and pick a day to come back"} </span>}
            {back && nice(back)}
          </p>
          <p className="text-muted-foreground tabular-nums">
            {out && back
              ? `${formatPrice(fares[out])} out, ${formatPrice(returnFares[back])} back, ${nightsBetween(out, back)} ${nightsBetween(out, back) === 1 ? "night" : "nights"}`
              : out
                ? `${formatPrice(fares[out])} out`
                : "Green days are the cheapest."}
          </p>
        </div>
        {out && back && <p className="text-2xl font-semibold tracking-[-0.03em] tabular-nums">{formatPrice(total)}</p>}
        <div className="flex w-full items-end gap-2 @md:w-auto">
          <NumberInput label="Nights" value={nights} min={1} max={30} onValueChange={setNights} className="w-28" />
          <SwankButton className="h-9 flex-1" onClick={cheapest}>
            <Sparkles /> Find the cheapest trip
          </SwankButton>
        </div>
      </div>
    </div>
  )
}
