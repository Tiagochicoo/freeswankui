"use client"

import * as React from "react"

import { type Series, seriesColors } from "@/components/swank/line-chart"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { StackedBars } from "@/components/swank/stacked-bars"
import { cn } from "@/lib/utils"

export type BreakdownMeasure = { label: string; format: (value: number) => string; series: Series[] }

export function BreakdownChart({
  title,
  labels,
  measures,
  className,
}: {
  title: string
  labels: string[]
  /** Each measure brings its own numbers. */ measures: BreakdownMeasure[]
  className?: string
}) {
  const [name, setName] = React.useState(measures[0].label)
  const measure = measures.find((m) => m.label === name) ?? measures[0]
  const totals = measure.series.map((s) => s.values.reduce((a, b) => a + b, 0))
  const all = totals.reduce((a, b) => a + b, 0)
  return (
    <section className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <header className="flex flex-wrap items-start justify-between gap-3 p-4">
        <div>
          <h3 className="font-medium">{title}</h3>
          <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] tabular-nums">{measure.format(all)}</p>
        </div>
        <SegmentedControl label="Measure" options={measures.map((m) => m.label)} value={name} onValueChange={setName} />
      </header>
      <div className="px-4 pb-3">
        <StackedBars key={name} title={title} labels={labels} series={measure.series} format={measure.format} />
      </div>
      <table className="w-full border-t border-border/70 text-left">
        <thead>
          <tr className="text-xs text-muted-foreground">
            <th scope="col" className="px-4 py-2 font-medium">
              Part
            </th>
            <th scope="col" className="px-4 py-2 text-right font-medium">
              Total
            </th>
            <th scope="col" className="w-1/3 px-4 py-2 font-medium">
              Share
            </th>
          </tr>
        </thead>
        <tbody>
          {measure.series.map((s, i) => (
            <tr key={s.label} className="border-t border-border/70">
              <th scope="row" className="px-4 py-2 font-medium">
                <span className="flex items-center gap-2">
                  <span aria-hidden className="size-2 rounded-[2px]" style={{ background: s.color ?? seriesColors[i % seriesColors.length] }} />
                  {s.label}
                </span>
              </th>
              <td className="px-4 py-2 text-right whitespace-nowrap tabular-nums">{measure.format(totals[i])}</td>
              <td className="px-4 py-2">
                <span className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/10">
                    <span
                      className="block h-full rounded-full transition-[width] duration-500"
                      style={{ width: `${(all ? totals[i] / all : 0) * 100}%`, background: s.color ?? seriesColors[i % seriesColors.length] }}
                    />
                  </span>
                  <span className="w-9 text-right text-muted-foreground tabular-nums">{Math.round((all ? totals[i] / all : 0) * 100)}%</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
