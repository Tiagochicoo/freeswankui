"use client"

import * as React from "react"

import { ChartEmpty, ChartGrid, ChartLabels, ChartScale, ChartTable, ChartTip, linePath, niceScale, useReadout } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type ForecastPoint = { low: number; likelyLow: number; mid: number; likelyHigh: number; high: number }

export type UsageOutlookProps = Omit<React.ComponentProps<"figure">, "title"> & {
  title: string
  /** Use per week so far. */
  past: number[]
  /** Weeks ahead, with a wide and a narrow range. */
  forecast: ForecastPoint[]
  note?: { week: number; label: string }
  unit?: string
  /** One per week, past and ahead. Without them, weeks count from now. */
  labels?: string[]
  /** Draws a line at a limit, such as a plan. */
  limit?: { value: number; label: string }
}

const line = "stroke-brand-600 dark:stroke-brand-400"

export function UsageOutlook({ title, past, forecast, note, unit = "M tokens", labels, limit, className, ...props }: UsageOutlookProps) {
  const now = past.length - 1
  const count = past.length + forecast.length
  const { at, plot } = useReadout(past.length ? count : 0, "points")
  const names = labels ?? Array.from({ length: count }, (_, i) => (i === now ? "Now" : `${i < now ? "" : "+"}${i - now}w`))
  const ticks = niceScale([...past, ...forecast.map((point) => point.high), limit?.value ?? 0])
  const x = (i: number) => (count > 1 ? (i / (count - 1)) * 100 : 50)
  const y = (value: number) => 100 - (value / ticks.at(-1)!) * 100
  const start = past.at(-1) ?? 0
  const end = forecast.at(-1)
  const ahead = at !== null && at > now ? forecast[at - now - 1] : undefined
  const read = (value: number) => Number(value.toFixed(1)).toLocaleString("en-US")
  const fan = (low: "low" | "likelyLow", high: "high" | "likelyHigh") => {
    const up: [number, number][] = [[x(now), y(start)], ...forecast.map((p, i): [number, number] => [x(past.length + i), y(p[high])])]
    const down = forecast.map((p, i): [number, number] => [x(past.length + i), y(p[low])]).reverse()
    return `${linePath(up)} ${down.length ? linePath([...down, [x(now), y(start)]]).replace("M", "L") : ""} Z`
  }
  return (
    <figure className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)} {...props}>
      <figcaption className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div>
          <h3 className="text-muted-foreground">{title}</h3>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
            <span className="text-[26px] leading-8 font-semibold tracking-[-0.03em] tabular-nums">{read(end?.mid ?? start)}</span>
            <span className="text-muted-foreground">
              {unit} {end && `expected in ${forecast.length} weeks`}
            </span>
          </p>
        </div>
        <div aria-hidden className="flex gap-3 pt-0.5 text-xs text-muted-foreground">
          {[
            ["Likely", "bg-brand-500/40"],
            ["Possible", "bg-brand-500/15"],
          ].map(([name, color]) => (
            <span key={name} className="flex items-center gap-1.5">
              <span className={cn("size-2 rounded-[3px]", color)} />
              {name}
            </span>
          ))}
        </div>
      </figcaption>
      <div className="mt-5 flex h-52 gap-3">
        {past.length > 0 && <ChartScale ticks={ticks} format={read} />}
        <div className="flex min-w-0 flex-1 flex-col">
          <div
            role="group"
            aria-roledescription="chart"
            aria-label={`${title}. ${read(start)} ${unit} now${end ? `, between ${read(end.low)} and ${read(end.high)} in ${forecast.length} weeks` : ""}. Use the arrow keys to read each week.`}
            {...plot}
            className="relative min-h-0 flex-1 touch-pan-y rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
          >
            <ChartGrid ticks={ticks} />
            {!past.length && <ChartEmpty />}
            <svg
              aria-hidden
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full overflow-visible transition-[clip-path] duration-700 ease-out [clip-path:inset(-10px)] motion-safe:starting:[clip-path:inset(-10px_100%_-10px_-10px)]"
            >
              {past.length > 0 && forecast.length > 0 && (
                <>
                  <path d={fan("low", "high")} className="fill-brand-500/12" />
                  <path d={fan("likelyLow", "likelyHigh")} className="fill-brand-500/22" />
                  <path
                    d={linePath([[x(now), y(start)], ...forecast.map((p, i): [number, number] => [x(past.length + i), y(p.mid)])])}
                    fill="none"
                    className={line}
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    vectorEffect="non-scaling-stroke"
                  />
                </>
              )}
              <path
                d={linePath(past.map((v, i) => [x(i), y(v)]))}
                fill="none"
                className={line}
                strokeWidth="2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {past.length > 0 && forecast.length > 0 && (
              <span aria-hidden className="pointer-events-none absolute inset-y-0 border-l border-foreground/20" style={{ left: `${x(now)}%` }} />
            )}
            {limit && (
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 border-t border-dashed border-red-500/70"
                style={{ top: `${y(limit.value)}%` }}
              >
                <span className="absolute bottom-0.5 left-0 rounded-sm bg-card/85 px-1 text-[11px] leading-4 text-red-700 dark:text-red-400">
                  {limit.label}
                </span>
              </span>
            )}
            {note && past[note.week] !== undefined && (
              <span
                aria-hidden={at !== null}
                className={cn(
                  "pointer-events-none absolute flex -translate-x-1/2 -translate-y-full flex-col items-center text-[11px] whitespace-nowrap text-muted-foreground transition-opacity",
                  at !== null && "opacity-0"
                )}
                style={{ left: `${x(note.week)}%`, top: `${y(past[note.week])}%` }}
              >
                {note.label}
                <span className="mt-1 h-3 w-px bg-foreground/30" />
                <span className="-mb-1 size-2 rounded-full border-2 border-brand-600 bg-card dark:border-brand-400" />
              </span>
            )}
            {at === null && past.length > 0 && (
              <span
                aria-hidden
                className="pointer-events-none absolute size-2.5 -translate-1/2 rounded-full bg-brand-600 ring-2 ring-card dark:bg-brand-400"
                style={{ left: `${x(now)}%`, top: `${y(start)}%` }}
              />
            )}
            {at !== null && (
              <>
                <span aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-foreground/25" style={{ left: `${x(at)}%` }} />
                <span
                  aria-hidden
                  className="pointer-events-none absolute size-2.5 -translate-1/2 rounded-full bg-brand-600 ring-2 ring-card dark:bg-brand-400"
                  style={{ left: `${x(at)}%`, top: `${y(ahead?.mid ?? past[at])}%` }}
                />
                <ChartTip
                  x={x(at)}
                  title={names[at]}
                  value={ahead ? undefined : `${read(past[at])} ${unit}`}
                  rows={
                    ahead && [
                      { label: "Expected", value: `${read(ahead.mid)} ${unit}` },
                      { label: "Likely", value: `${read(ahead.likelyLow)} to ${read(ahead.likelyHigh)}` },
                      { label: "Possible", value: `${read(ahead.low)} to ${read(ahead.high)}` },
                    ]
                  }
                />
              </>
            )}
          </div>
          <ChartLabels labels={names} spread="points" active={at ?? now} />
        </div>
      </div>
      <span aria-live="polite" className="sr-only">
        {at !== null &&
          (ahead
            ? `${names[at]}: ${read(ahead.mid)} ${unit} expected, likely ${read(ahead.likelyLow)} to ${read(ahead.likelyHigh)}`
            : `${names[at]}: ${read(past[at])} ${unit}`)}
      </span>
      <ChartTable
        title={title}
        head={["Week", unit, "Lowest", "Highest"]}
        rows={names.map((name, i) => {
          const point = forecast[i - past.length]
          return point ? [name, read(point.mid), read(point.low), read(point.high)] : [name, read(past[i] ?? 0), "", ""]
        })}
      />
    </figure>
  )
}
