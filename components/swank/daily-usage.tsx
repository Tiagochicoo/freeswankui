"use client"

import * as React from "react"

import { Badge } from "@/components/swank/badge"
import {
  ChartEmpty,
  ChartGrid,
  ChartLabels,
  ChartScale,
  ChartTable,
  ChartTip,
  fullNumber,
  niceScale,
  shortNumber,
  useReadout,
} from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type DailyUsageProps = Omit<React.ComponentProps<"section">, "title"> & {
  title: string
  days: { label: string; value: number }[]
  /** Marks the last bar as still counting. */
  live?: boolean
  /** Where the last day is heading, drawn as a dashed outline. */
  expected?: number
  format?: (value: number) => string
  /** For the scale, when it needs a shorter format than the readout. */
  formatTick?: (value: number) => string
}

export function DailyUsage({
  title,
  days,
  live,
  expected,
  format = fullNumber,
  formatTick = format === fullNumber ? shortNumber : format,
  className,
  ...props
}: DailyUsageProps) {
  const { at, plot } = useReadout(days.length)
  const ticks = niceScale([...days.map((day) => day.value), expected ?? 0], 3)
  const top = ticks.at(-1)!
  const total = days.reduce((sum, day) => sum + day.value, 0)
  const last = days.length - 1
  const tall = (value: number) => `${(Math.max(0, value) / top) * 100}%`
  return (
    <section className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)} {...props}>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-muted-foreground">{title}</h3>
          <p className="mt-1 text-[26px] leading-8 font-semibold tracking-[-0.03em] tabular-nums">{format(total)}</p>
        </div>
        {live && (
          <Badge tone="green" dot="live">
            Real-time
          </Badge>
        )}
      </div>
      <div className="mt-5 flex h-44 gap-3">
        {days.length > 0 && <ChartScale ticks={ticks} format={formatTick} />}
        <div className="flex min-w-0 flex-1 flex-col">
          <div
            role="group"
            aria-roledescription="chart"
            aria-label={`${title}, ${format(total)}. Use the arrow keys to read each day.`}
            {...plot}
            className="relative flex min-h-0 flex-1 touch-pan-y rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
          >
            <ChartGrid ticks={ticks} />
            {!days.length && <ChartEmpty />}
            {days.map((day, i) => {
              const open = live && i === last
              return (
                <div key={i} className="relative min-w-0 flex-1">
                  {open && expected !== undefined && expected > day.value && (
                    <span
                      className="absolute inset-x-[12%] bottom-0 rounded-t-[min(4px,var(--radius,4px))] border border-b-0 border-dashed border-brand-500/60"
                      style={{ height: tall(expected) }}
                    />
                  )}
                  <span
                    className={cn(
                      "absolute inset-x-[12%] bottom-0 origin-bottom rounded-t-[min(4px,var(--radius,4px))] transition-[height,background-color,scale] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:scale-y-0 motion-reduce:transition-none",
                      i === at ? "bg-brand-600 dark:bg-brand-400" : at !== null || open ? "bg-brand-500/45" : "bg-brand-500",
                      // Stripes say that the day is not over.
                      open && "bg-[repeating-linear-gradient(135deg,var(--brand-500)_0_2px,transparent_2px_5px)]"
                    )}
                    style={{ height: tall(day.value), minHeight: day.value > 0 ? 2 : 0 }}
                  />
                </div>
              )
            })}
            {at !== null && (
              <ChartTip
                x={((at + 0.5) / days.length) * 100}
                title={days[at].label}
                value={format(days[at].value)}
                rows={
                  live && at === last
                    ? [{ label: "Still counting", value: "" }, ...(expected === undefined ? [] : [{ label: "Expected", value: format(expected) }])]
                    : []
                }
              />
            )}
          </div>
          <ChartLabels labels={days.map((day) => day.label)} active={at} />
        </div>
      </div>
      <span aria-live="polite" className="sr-only">
        {at !== null && `${days[at].label}: ${format(days[at].value)}${live && at === last ? ", still counting" : ""}`}
      </span>
      <ChartTable title={title} head={["Day", title]} rows={days.map((day) => [day.label, format(day.value)])} />
    </section>
  )
}
