"use client"

import * as React from "react"

import {
  ChartEmpty,
  ChartGrid,
  ChartLabels,
  ChartScale,
  ChartTable,
  ChartTip,
  fullNumber,
  niceScale,
  type Series,
  seriesColors,
  shortNumber,
  useReadout,
} from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type StackedBarsProps = Omit<React.ComponentProps<"figure">, "title"> & {
  title: string
  labels: string[]
  series: Series[]
  format?: (value: number) => string
  /** For the scale, when it needs a shorter format than the readout. */
  formatTick?: (value: number) => string
  /** Height of the plot in pixels, with its labels. */
  height?: number
  /** Shown when there is nothing to draw. */
  empty?: React.ReactNode
}

/** Press a legend entry to hide that part. Values below 0 stack downward. */
export function StackedBars({
  title,
  labels,
  series,
  format = fullNumber,
  formatTick = format === fullNumber ? shortNumber : format,
  height = 208,
  empty,
  className,
  ...props
}: StackedBarsProps) {
  const { at, plot } = useReadout(labels.length)
  const [hidden, setHidden] = React.useState<string[]>([])
  const parts = series.map((s, i) => ({ ...s, color: s.color ?? seriesColors[i % seriesColors.length] }))
  const live = parts.filter((s) => !hidden.includes(s.label))
  const sum = (i: number, sign = 0) => live.reduce((all, s) => all + (sign * (s.values[i] ?? 0) >= 0 ? (s.values[i] ?? 0) : 0), 0)
  const ticks = niceScale(labels.flatMap((_, i) => [sum(i, 1), sum(i, -1)]))
  const reach = ticks.at(-1)! - ticks[0]
  const zero = (-ticks[0] / reach) * 100
  return (
    <figure className={cn("w-full text-xs", className)} {...props}>
      <figcaption className="-mx-1.5 mb-3 flex flex-wrap gap-x-1">
        <span className="sr-only">{title}</span>
        {parts.map((s) => {
          const off = hidden.includes(s.label)
          return (
            <button
              key={s.label}
              type="button"
              aria-pressed={!off}
              onClick={() => setHidden(off ? hidden.filter((h) => h !== s.label) : [...hidden, s.label])}
              className="flex h-8 items-center gap-1.5 rounded-md px-1.5 text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                aria-hidden
                className="size-2 rounded-[3px] ring-1 ring-inset transition-colors"
                style={{ background: off ? "transparent" : s.color, ["--tw-ring-color" as string]: s.color }}
              />
              <span className={cn(off && "line-through opacity-70")}>{s.label}</span>
            </button>
          )
        })}
      </figcaption>
      <div className="flex gap-3" style={{ height }}>
        {labels.length > 0 && <ChartScale ticks={ticks} format={formatTick} />}
        <div className="flex min-w-0 flex-1 flex-col">
          <div
            role="group"
            aria-roledescription="chart"
            aria-label={`${title}. Use the arrow keys to read each bar.`}
            {...plot}
            className="relative flex min-h-0 flex-1 touch-pan-y rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
          >
            <ChartGrid ticks={ticks} />
            {!labels.length && <ChartEmpty>{empty}</ChartEmpty>}
            {labels.map((_, i) => (
              <div
                key={i}
                className={cn(
                  "relative flex min-w-0 flex-1 justify-center rounded-sm transition-[opacity,background-color] duration-200",
                  at === i && "bg-foreground/4",
                  at !== null && at !== i && "opacity-45"
                )}
              >
                {[1, -1].map((sign) => {
                  const own = live.filter((s) => (s.values[i] ?? 0) * sign > 0)
                  return (
                    <span
                      key={sign}
                      className={cn(
                        "absolute flex w-[56%] max-w-9 gap-0.5 overflow-hidden transition-[height,scale] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-safe:starting:scale-y-0",
                        sign > 0 ? "origin-bottom flex-col-reverse rounded-t-[min(5px,var(--radius,5px))]" : "origin-top flex-col rounded-b-[min(5px,var(--radius,5px))]"
                      )}
                      style={{
                        height: `${(Math.abs(sum(i, sign)) / reach) * 100}%`,
                        ...(sign > 0 ? { bottom: `${zero}%` } : { top: `${100 - zero}%` }),
                      }}
                    >
                      {own.map((s) => (
                        <span key={s.label} className="min-h-0 basis-0" style={{ flexGrow: Math.abs(s.values[i]), background: s.color }} />
                      ))}
                    </span>
                  )
                })}
              </div>
            ))}
            {at !== null && (
              <ChartTip
                x={((at + 0.5) / labels.length) * 100}
                title={labels[at]}
                value={format(sum(at))}
                rows={live.map((s) => ({ label: s.label, value: format(s.values[at] ?? 0), color: s.color })).reverse()}
              />
            )}
          </div>
          <ChartLabels labels={labels} active={at} />
        </div>
      </div>
      <span aria-live="polite" className="sr-only">
        {at !== null && `${labels[at]}: ${format(sum(at))}. ${live.map((s) => `${s.label} ${format(s.values[at] ?? 0)}`).join(", ")}`}
      </span>
      <ChartTable
        title={title}
        head={["Period", ...parts.map((s) => s.label)]}
        rows={labels.map((label, i) => [label, ...parts.map((s) => format(s.values[i] ?? 0))])}
      />
    </figure>
  )
}
