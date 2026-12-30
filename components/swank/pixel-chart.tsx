"use client"

import * as React from "react"

import {
  ChartEmpty,
  ChartLabels,
  ChartScale,
  ChartTable,
  fullNumber,
  niceScale,
  shortNumber,
  useReadout,
  useWidth,
} from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type PixelChartProps = Omit<React.ComponentProps<"figure">, "title"> & {
  title: string
  /** Values below 0 count as 0. */
  data: { label: string; value: number }[]
  /** Squares from bottom to top. */
  rows?: number
  format?: (value: number) => string
  /** For the scale, when it needs a shorter format than the readout. */
  formatTick?: (value: number) => string
  /** Shown when there is nothing to draw. */
  empty?: React.ReactNode
}

/** Columns fill from the bottom left, one square at a time, so the last row can be part full. */
export function PixelChart({
  title,
  data,
  rows = 14,
  format = fullNumber,
  formatTick = format === fullNumber ? shortNumber : format,
  empty,
  className,
  ...props
}: PixelChartProps) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const { at, plot } = useReadout(data.length)
  const count = Math.max(1, data.length)
  const ticks = niceScale(data.map((d) => Math.max(0, d.value)))
  const active = at ?? data.length - 1
  const band = width / count
  // Squares keep about the same size, so wide columns get more of them side by side.
  const gap = 2.5
  const across = Math.max(1, Math.round((band - 6) / 10))
  const between = band > 14 ? 8 : 3.5
  const pitch = Math.max(3, (band - between + gap) / across)
  const side = pitch - gap
  const height = rows * pitch - gap
  const squares = (from: number, to: number, left: number) => {
    let d = ""
    for (let n = from; n < to; n++)
      d += `M${(left + (n % across) * pitch).toFixed(1)} ${(height - side - Math.floor(n / across) * pitch).toFixed(1)}h${side.toFixed(1)}v${side.toFixed(1)}h-${side.toFixed(1)}z`
    return d
  }
  const shown = data[active]
  return (
    <figure className={cn("w-full text-[11px]", className)} {...props}>
      <figcaption className="mb-5 flex items-baseline gap-2">
        <span className="text-[26px] leading-8 font-semibold tracking-[-0.03em] tabular-nums">{format(shown?.value ?? 0)}</span>
        <span className="text-[13px] text-muted-foreground">
          {title}
          {shown && `, ${shown.label}`}
        </span>
      </figcaption>
      <div className="flex gap-3">
        {data.length > 0 && <ChartScale ticks={ticks} format={formatTick} />}
        <div className="min-w-0 flex-1">
          <div
            ref={ref}
            role="group"
            aria-roledescription="chart"
            aria-label={`${title}. Use the arrow keys to read each column.`}
            {...plot}
            className="relative touch-pan-y rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
            style={{ height: width ? height : rows * 11 }}
          >
            {!data.length && <ChartEmpty>{empty}</ChartEmpty>}
            <svg aria-hidden className="absolute inset-0 size-full">
              {width > 0 &&
                data.map((d, i) => {
                  const left = i * band + between / 2
                  const lit = Math.max(d.value > 0 ? 1 : 0, Math.min(rows * across, Math.round((d.value / ticks.at(-1)!) * rows * across)))
                  return (
                    <g key={i}>
                      <path d={squares(lit, rows * across, left)} className="fill-foreground/6" />
                      <path
                        d={squares(0, lit, left)}
                        style={{ transitionDelay: `${i * 20}ms, 0ms` }}
                        className={cn(
                          "transition-[clip-path,fill] duration-500 ease-out [clip-path:inset(0)] motion-safe:starting:[clip-path:inset(100%_0_0_0)] motion-reduce:transition-none",
                          i === active ? "fill-brand-600 dark:fill-brand-500" : "fill-brand-500/40 dark:fill-brand-500/45"
                        )}
                      />
                    </g>
                  )
                })}
            </svg>
          </div>
          <ChartLabels labels={data.map((d) => d.label)} active={active} />
        </div>
      </div>
      <span aria-live="polite" className="sr-only">
        {at !== null && `${data[at].label}: ${format(data[at].value)}`}
      </span>
      <ChartTable title={title} head={["Period", title]} rows={data.map((d) => [d.label, format(d.value)])} />
    </figure>
  )
}
