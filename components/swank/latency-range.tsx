"use client"

import * as React from "react"

import { Badge } from "@/components/swank/badge"
import { ChartEmpty, ChartGrid, ChartLabels, ChartScale, ChartTable, ChartTip, niceScale, useReadout } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type LatencyHour = { label: string; /** Typical time in seconds. */ p50: number; /** 95% of answers are faster than this. */ p95: number }

export type LatencyRangeProps = Omit<React.ComponentProps<"section">, "title"> & {
  title: string
  hours: LatencyHour[]
  /** Times above this are marked. */
  target: number
}

export function LatencyRange({ title, hours, target, className, ...props }: LatencyRangeProps) {
  const { at, plot } = useReadout(hours.length)
  const now = hours.at(-1)
  const ticks = niceScale([target, ...hours.map((hour) => hour.p95)], 3)
  const y = (value: number) => (value / ticks.at(-1)!) * 100
  const over = hours.filter((hour) => hour.p95 > target).length
  const active = at ?? hours.length - 1
  return (
    <section className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-muted-foreground">{title}</h3>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="text-[26px] leading-8 font-semibold tracking-[-0.03em] tabular-nums">{now ? `${now.p50} to ${now.p95}s` : "–"}</span>
            {now && <span className="text-muted-foreground">at {now.label}</span>}
          </p>
        </div>
        {hours.length > 0 && <Badge tone={over ? "red" : "green"}>{over ? `${over} over target` : "All on target"}</Badge>}
      </div>
      <div className="mt-5 flex h-44 gap-3">
        {hours.length > 0 && <ChartScale ticks={ticks} format={(value) => `${value}s`} />}
        <div className="flex min-w-0 flex-1 flex-col">
          <div
            role="group"
            aria-roledescription="chart"
            aria-label={`${title}. Use the arrow keys to read each hour.`}
            {...plot}
            className="relative flex min-h-0 flex-1 touch-pan-y rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
          >
            <ChartGrid ticks={ticks} />
            {!hours.length && <ChartEmpty />}
            {hours.map((hour, i) => (
              <div key={i} className={cn("relative min-w-0 flex-1 rounded-sm transition-colors", at === i && "bg-foreground/4")}>
                <span
                  className={cn(
                    "absolute left-1/2 w-[46%] max-w-4 min-w-1.5 -translate-x-1/2 overflow-hidden rounded-full transition-[background-color,height,bottom,scale] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:scale-y-0 motion-reduce:transition-none",
                    i === active ? "bg-blue-600 dark:bg-blue-500" : "bg-blue-500/40 dark:bg-blue-500/45"
                  )}
                  style={{ bottom: `${y(hour.p50)}%`, height: `${Math.max(3, y(hour.p95 - hour.p50))}%` }}
                >
                  {hour.p95 > target && (
                    <span
                      className="absolute inset-x-0 top-0 border-b-[1.5px] border-card bg-red-500"
                      style={{ height: `${((hour.p95 - Math.max(target, hour.p50)) / (hour.p95 - hour.p50 || 1)) * 100}%` }}
                    />
                  )}
                </span>
              </div>
            ))}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 border-t border-dashed border-red-500/70"
              style={{ bottom: `${y(target)}%` }}
            >
              <span className="absolute right-0 bottom-0.5 rounded bg-card/85 px-1 text-[11px] leading-4 text-red-700 dark:text-red-400">
                Target {target}s
              </span>
            </span>
            {at !== null && (
              <ChartTip
                x={((at + 0.5) / hours.length) * 100}
                title={hours[at].label}
                rows={[
                  { label: "Typical", value: `${hours[at].p50}s` },
                  { label: "Slowest 5% from", value: `${hours[at].p95}s` },
                  ...(hours[at].p95 > target
                    ? [{ label: "Over target", value: `${Number((hours[at].p95 - target).toFixed(2))}s`, color: "var(--color-red-500)" }]
                    : []),
                ]}
              />
            )}
          </div>
          <ChartLabels labels={hours.map((hour) => hour.label)} active={active} />
        </div>
      </div>
      <span aria-live="polite" className="sr-only">
        {at !== null &&
          `${hours[at].label}: typically ${hours[at].p50} seconds, slow ones ${hours[at].p95}${hours[at].p95 > target ? ", over target" : ""}`}
      </span>
      <ChartTable
        title={title}
        head={["Hour", "Typical", "95% faster than"]}
        rows={hours.map((hour) => [hour.label, `${hour.p50}s`, `${hour.p95}s`])}
      />
    </section>
  )
}
