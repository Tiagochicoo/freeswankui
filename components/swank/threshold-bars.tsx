"use client"

import * as React from "react"

import { ChartEmpty, ChartTip, useReadout } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type ThresholdBarsProps = Omit<React.ComponentProps<"figure">, "title"> & {
  title: string
  note?: string
  data: { label: string; value: number; /** Drawn faintly, such as a day off. */ off?: boolean }[]
  limit: number
  format?: (value: number) => string
  /** Height of the bars in pixels. */
  height?: number
}

/** The part of a bar above the limit turns red. */
export function ThresholdBars({ title, note, data, limit, format = String, height = 56, className, ...props }: ThresholdBarsProps) {
  const { at, plot } = useReadout(data.length)
  const most = Math.max(limit * 1.2, ...data.map((item) => item.value)) || 1
  const line = (limit / most) * 100
  const over = (value: number) => Number((value - limit).toFixed(2))
  return (
    <figure className={cn("w-full rounded-2xl bg-card p-3 text-xs shadow-xs ring-1 ring-border/70", className)} {...props}>
      <figcaption className="mb-3 flex justify-between gap-3">
        <span className="font-medium">{title}</span>
        {note && <span className="text-muted-foreground tabular-nums">{note}</span>}
      </figcaption>
      <div
        role="group"
        aria-roledescription="chart"
        aria-label={`${title}. ${data.filter((item) => item.value > limit).length} of ${data.length} over the limit of ${format(limit)}. Use the arrow keys to read each bar.`}
        {...plot}
        className="relative flex touch-pan-y rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
        style={{ height }}
      >
        {!data.length && <ChartEmpty />}
        {data.map((item, i) => {
          const tall = (Math.max(0, item.value) / most) * 100
          return (
            <div key={i} className="relative min-w-0 flex-1">
              <span
                className="absolute inset-x-[10%] bottom-0 mx-auto max-w-9 origin-bottom overflow-hidden rounded-t-[min(3px,var(--radius,3px))] transition-[height,scale] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:scale-y-0 motion-reduce:transition-none"
                style={{ height: `${tall}%`, minHeight: item.value > 0 ? 2 : 0 }}
              >
                <span
                  className={cn(
                    "absolute inset-0",
                    "transition-colors",
                    item.off ? "bg-foreground/12" : at === null ? "bg-brand-500/50" : at === i ? "bg-brand-500" : "bg-brand-500/30"
                  )}
                />
                {item.value > limit && (
                  <span
                    className="absolute inset-x-0 top-0 border-b border-card bg-red-600 dark:bg-red-500"
                    style={{ height: `${((item.value - limit) / item.value) * 100}%` }}
                  />
                )}
              </span>
            </div>
          )
        })}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 border-t border-dashed border-foreground/45"
          style={{ bottom: `${line}%` }}
        />
        {at !== null && (
          <ChartTip
            x={((at + 0.5) / data.length) * 100}
            y={100 - (Math.max(limit, data[at].value) / most) * 100}
            title={data[at].label}
            value={format(data[at].value)}
            rows={data[at].value > limit ? [{ label: "Over the limit", value: format(over(data[at].value)), color: "var(--color-red-500)" }] : []}
          />
        )}
      </div>
      <div aria-hidden className="mt-1.5 flex text-center text-[11px] text-muted-foreground">
        {data.map((item, i) => (
          <span key={i} className={cn("min-w-0 flex-1 transition-colors", at === i && "font-medium text-foreground")}>
            {item.label[0]}
          </span>
        ))}
      </div>
      <span aria-live="polite" className="sr-only">
        {at !== null && `${data[at].label}: ${format(data[at].value)}${data[at].value > limit ? ", over the limit" : ""}`}
      </span>
    </figure>
  )
}
