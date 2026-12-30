"use client"

import * as React from "react"

import {
  ChartEmpty,
  ChartGrid,
  ChartLabels,
  ChartScale,
  ChartTable,
  ChartTip,
  niceScale,
  shortNumber,
  type Series,
  useReadout,
} from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type BarChartDatum = { label: string; primary: number; secondary?: number }

export type BarChartProps = Omit<React.ComponentProps<"figure">, "title"> & {
  title: string
  data?: BarChartDatum[]
  primaryLabel?: string
  secondaryLabel?: string
  /** The same data a LineChart takes, instead of `data`: one label per group, and one or two series. */
  labels?: string[]
  series?: Series[]
  format?: (value: number) => string
  /** For the scale, when it needs a shorter format than the readout. */
  formatTick?: (value: number) => string
  /** Adds a legend above the bars. */
  legend?: boolean
  /** Height of the plot in pixels, with its labels. */
  height?: number
  /** Shown when there is nothing to draw. */
  empty?: React.ReactNode
}

const fills = {
  primary: ["bg-brand-600 dark:bg-brand-500", "bg-brand-500/45 dark:bg-brand-500/50"],
  secondary: ["bg-foreground/35", "bg-foreground/15"],
}

/** Paired bars. The last period is highlighted until you read another one. */
export function BarChart({
  title,
  labels = [],
  series = [],
  data = labels.map((label, i) => ({ label, primary: series[0]?.values[i] ?? 0, secondary: series[1]?.values[i] })),
  primaryLabel = series[0]?.label ?? title,
  secondaryLabel = series[1]?.label,
  format,
  formatTick = format ?? shortNumber,
  legend,
  height = 224,
  empty,
  className,
  ...props
}: BarChartProps) {
  const say = format ?? ((value: number) => value.toLocaleString("en-US"))
  const { at, plot } = useReadout(data.length)
  const ticks = niceScale(data.flatMap((d) => [d.primary, d.secondary ?? 0]))
  const reach = ticks.at(-1)! - ticks[0]
  const zero = (-ticks[0] / reach) * 100
  const active = at ?? data.length - 1
  const bar = (value: number, i: number, kind: keyof typeof fills) => {
    const size = (Math.abs(value) / reach) * 100
    return (
      <span
        key={kind}
        className={cn(
          "relative h-full max-w-6 flex-1",
          "*:absolute *:inset-x-0 *:transition-[height,bottom,background-color,scale] *:duration-400 *:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:*:scale-y-0 motion-reduce:*:transition-none"
        )}
      >
        <span
          className={cn(value < 0 ? "origin-top rounded-b-[min(4px,var(--radius,4px))]" : "origin-bottom rounded-t-[min(4px,var(--radius,4px))]", fills[kind][i === active ? 0 : 1])}
          style={{ height: `${size}%`, bottom: `${value < 0 ? zero - size : zero}%`, minHeight: value ? 2 : 0 }}
        />
      </span>
    )
  }
  return (
    <figure className={cn("w-full", className)} {...props}>
      {legend && (
        <figcaption className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {[primaryLabel, secondaryLabel].map(
            (label, i) =>
              label && (
                <span key={label} className="flex items-center gap-1.5">
                  <span aria-hidden className={cn("size-2 rounded-[3px]", i ? "bg-foreground/35" : "bg-brand-600 dark:bg-brand-500")} />
                  {label}
                </span>
              )
          )}
        </figcaption>
      )}
      <div className="flex gap-3" style={{ height }}>
        {data.length > 0 && <ChartScale ticks={ticks} format={formatTick} />}
        <div className="flex min-w-0 flex-1 flex-col">
          <div
            role="group"
            aria-roledescription="chart"
            aria-label={`${title}. Use the arrow keys to read each bar.`}
            {...plot}
            className="relative flex min-h-0 flex-1 touch-pan-y rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
          >
            <ChartGrid ticks={ticks} />
            {!data.length && <ChartEmpty>{empty}</ChartEmpty>}
            {data.map((d, i) => (
              <div key={i} className={cn("relative flex min-w-0 flex-1 justify-center rounded-sm transition-colors", at === i && "bg-foreground/4")}>
                <span className="flex w-[72%] justify-center gap-0.5">
                  {bar(d.primary, i, "primary")}
                  {d.secondary !== undefined && bar(d.secondary, i, "secondary")}
                </span>
              </div>
            ))}
            {at !== null && (
              <ChartTip
                x={((at + 0.5) / data.length) * 100}
                title={data[at].label}
                rows={[
                  { label: primaryLabel, value: say(data[at].primary), color: "var(--brand-500)" },
                  ...(data[at].secondary === undefined
                    ? []
                    : [
                        {
                          label: secondaryLabel ?? "Before",
                          value: say(data[at].secondary),
                          color: "color-mix(in oklab, var(--foreground) 35%, transparent)",
                        },
                      ]),
                ]}
              />
            )}
          </div>
          <ChartLabels labels={data.map((d) => d.label)} active={active} />
        </div>
      </div>
      <span aria-live="polite" className="sr-only">
        {at !== null &&
          `${data[at].label}: ${primaryLabel} ${say(data[at].primary)}${data[at].secondary === undefined ? "" : `, ${secondaryLabel ?? "Before"} ${say(data[at].secondary)}`}`}
      </span>
      <ChartTable
        title={title}
        head={["Period", primaryLabel, ...(secondaryLabel ? [secondaryLabel] : [])]}
        rows={data.map((d) => [d.label, say(d.primary), ...(secondaryLabel ? [d.secondary === undefined ? "" : say(d.secondary)] : [])])}
      />
    </figure>
  )
}
