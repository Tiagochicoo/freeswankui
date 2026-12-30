"use client"

import * as React from "react"

import { Slider } from "@/components/swank/slider"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type LoanPlan = {
  price: number
  /** Paid up front. */
  deposit: number
  /** Interest a year, in percent. */
  rate: number
  years: number
  /** Paid on top each month. */
  extra: number
}

export type LoanPlannerProps = {
  value: LoanPlan
  onValueChange: (value: LoanPlan) => void
  /** The highest home price on the slider. */
  maxPrice?: number
  /** The first year of the loan. */
  startYear?: number
  /** The currency code, such as "EUR". */
  currency?: string
  className?: string
}

export type LoanYear = { left: number; interest: number; paid: number }
/** The debt at the end of each year. `monthly` leaves out the extra payment. */
export function loanSchedule({ price, deposit, rate, years, extra }: LoanPlan) {
  const debt = Math.max(0, price - deposit)
  const part = rate / 1200
  const months = years * 12
  const monthly = part ? (debt * part) / (1 - (1 + part) ** -months) : debt / months
  const list: LoanYear[] = [{ left: debt, interest: 0, paid: 0 }]
  let [left, interest, paid, count] = [debt, 0, 0, 0]
  while (left > 0.005 && count < months) {
    const cost = left * part
    const pay = Math.min(left, monthly - cost + extra)
    interest += cost
    paid += pay
    left -= pay
    count++
    if (count % 12 === 0 || left <= 0.005) list.push({ left: Math.max(0, left), interest, paid })
  }
  return { monthly, months: count, interest, list }
}

export function LoanPlanner({
  value,
  onValueChange,
  maxPrice = 1000000,
  startYear = new Date().getFullYear(),
  currency = "USD",
  className,
}: LoanPlannerProps) {
  const [box, width] = useWidth<HTMLDivElement>()
  const [year, setYear] = React.useState<number>()
  const money = (amount: number) => amount.toLocaleString("en-US", { style: "currency", currency, maximumFractionDigits: 0 })
  const short = (amount: number) => amount.toLocaleString("en-US", { style: "currency", currency, notation: "compact", maximumFractionDigits: 1 })
  const set = (change: Partial<LoanPlan>) => {
    const next = { ...value, ...change }
    onValueChange({ ...next, deposit: Math.min(next.deposit, next.price * 0.9) })
  }
  const plan = loanSchedule(value)
  const plain = loanSchedule({ ...value, extra: 0 })
  const height = 190
  const top = Math.max(1, plain.list[0].left)
  const x = (at: number) => (at / value.years) * width
  const y = (amount: number) => 8 + (1 - amount / top) * (height - 8)
  const line = (list: LoanYear[], end: number) =>
    list.map((one, i) => `${i ? "L" : "M"}${x(i === list.length - 1 ? end : i).toFixed(1)} ${y(one.left).toFixed(1)}`).join(" ")
  const saved = plain.interest - plan.interest
  const sooner = plain.months - plan.months
  const at = year ?? Math.min(10, value.years)
  const shown = plan.list[Math.min(at, plan.list.length - 1)]
  const read = (event: React.PointerEvent<HTMLElement>) => {
    const area = event.currentTarget.getBoundingClientRect()
    setYear(Math.max(0, Math.min(value.years, Math.round(((event.clientX - area.left) / area.width) * value.years))))
  }
  const share = plan.interest / Math.max(1, plan.interest + plan.list[0].left)
  return (
    <div className={cn("@container w-full text-[13px]", className)}>
      <div className="grid gap-x-8 gap-y-6 @2xl:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
        <div>
          <p className="text-muted-foreground">You pay each month</p>
          <p className="text-4xl font-semibold tracking-[-0.04em] tabular-nums">{money(plan.monthly + value.extra)}</p>
          <div className="mt-5 space-y-3">
            {[
              { label: "Home price", value: value.price, min: 50000, max: maxPrice, step: 5000, show: money(value.price), key: "price" },
              {
                label: "Paid up front",
                value: value.deposit,
                min: 0,
                max: value.price * 0.9,
                step: 1000,
                show: `${money(value.deposit)}, ${Math.round((value.deposit / value.price) * 100)}%`,
                key: "deposit",
              },
              { label: "Interest", value: value.rate, min: 0, max: 12, step: 0.05, show: `${value.rate.toFixed(2)}%`, key: "rate" },
              { label: "Length", value: value.years, min: 5, max: 40, step: 1, show: `${value.years} years`, key: "years" },
              { label: "Extra each month", value: value.extra, min: 0, max: 2000, step: 25, show: money(value.extra), key: "extra" },
            ].map((one) => (
              <div key={one.key}>
                <div aria-hidden className="flex justify-between gap-2">
                  <span className="text-muted-foreground">{one.label}</span>
                  <span className="font-medium tabular-nums">{one.show}</span>
                </div>
                <Slider
                  label={one.label}
                  value={one.value}
                  min={one.min}
                  max={one.max}
                  step={one.step}
                  format={() => one.show}
                  onValueChange={(next) => set({ [one.key]: next })}
                  className="h-6 [&>label]:sr-only [&>output]:hidden"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="font-semibold">What you still owe</p>
            <p className="text-xs text-muted-foreground tabular-nums">
              End of {startYear + at}: <span className="font-medium text-foreground">{money(shown.left)}</span>
            </p>
          </div>
          <div
            ref={box}
            role="slider"
            tabIndex={0}
            aria-label="Year"
            aria-valuemin={0}
            aria-valuemax={value.years}
            aria-valuenow={at}
            aria-valuetext={`${startYear + at}, ${money(shown.left)} left`}
            onKeyDown={(event) => {
              const by = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: -1, ArrowUp: 1 }[event.key]
              if (!by) return
              event.preventDefault()
              setYear(Math.max(0, Math.min(value.years, at + by)))
            }}
            onPointerMove={read}
            onPointerDown={read}
            className="relative mt-3 touch-pan-y rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width={width} height={height} aria-hidden className="block overflow-visible">
              {[1, 0.5, 0].map((part) => (
                <g key={part}>
                  <line x2={width} y1={y(top * part)} y2={y(top * part)} className="stroke-border" strokeWidth={1} />
                  {part > 0 && (
                    <text x={width} y={y(top * part) + 14} textAnchor="end" className="fill-muted-foreground text-[11px]">
                      {short(top * part)}
                    </text>
                  )}
                </g>
              ))}
              {width > 0 && (
                <>
                  <path d={`${line(plan.list, plan.months / 12)} L${x(plan.months / 12)} ${height} L0 ${height} Z`} className="fill-brand-500/12" />
                  {value.extra > 0 && (
                    <path d={line(plain.list, value.years)} fill="none" strokeWidth={1.5} strokeDasharray="4 4" className="stroke-foreground/40" />
                  )}
                  <path
                    d={line(plan.list, plan.months / 12)}
                    fill="none"
                    strokeWidth={2.25}
                    strokeLinejoin="round"
                    className="stroke-brand-600 dark:stroke-brand-400"
                  />
                  <line x1={x(at)} x2={x(at)} y1={0} y2={height} className="stroke-foreground/25" />
                  <circle cx={x(at)} cy={y(shown.left)} r={4.5} strokeWidth={2} className="fill-brand-600 stroke-card dark:fill-brand-400" />
                </>
              )}
            </svg>
          </div>
          <div aria-hidden className="mt-1.5 flex justify-between text-xs text-muted-foreground tabular-nums">
            <span>{startYear}</span>
            <span>{startYear + Math.round(value.years / 2)}</span>
            <span>{startYear + value.years}</span>
          </div>
          <div className="mt-5">
            <div aria-hidden className="flex h-2.5 gap-0.5 overflow-hidden rounded-full">
              <span className="bg-brand-600 transition-[flex-grow] duration-300 dark:bg-brand-500" style={{ flexGrow: 1 - share }} />
              <span className="bg-amber-500 transition-[flex-grow] duration-300" style={{ flexGrow: share }} />
            </div>
            <dl className="mt-2.5 grid grid-cols-2 gap-3">
              <div>
                <dt className="flex items-center gap-1.5 text-muted-foreground">
                  <span aria-hidden className="size-2 rounded-full bg-brand-600 dark:bg-brand-500" /> Loan
                </dt>
                <dd className="text-lg font-semibold tracking-[-0.02em] tabular-nums">{money(plan.list[0].left)}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-muted-foreground">
                  <span aria-hidden className="size-2 rounded-full bg-amber-500" /> Interest
                </dt>
                <dd className="text-lg font-semibold tracking-[-0.02em] tabular-nums">{money(plan.interest)}</dd>
              </div>
            </dl>
          </div>
          <p
            aria-live="polite"
            className={cn(
              "mt-4 rounded-xl px-3 py-2.5 text-pretty",
              value.extra > 0 ? "bg-emerald-500/12 text-emerald-800 dark:text-emerald-300" : "bg-muted/60 text-muted-foreground"
            )}
          >
            {value.extra > 0
              ? `Paying ${money(value.extra)} extra saves ${money(saved)} in interest and ends the loan ${sooner >= 12 ? `${Math.floor(sooner / 12)} ${sooner < 24 ? "year" : "years"}` : ""}${sooner >= 12 && sooner % 12 ? " and " : ""}${sooner % 12 || sooner < 12 ? `${sooner % 12} ${sooner % 12 === 1 ? "month" : "months"}` : ""} sooner.`
              : "Add a little extra each month to see what it saves."}
          </p>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">An estimate with a fixed rate, without taxes, fees or insurance. Not financial advice.</p>
    </div>
  )
}
