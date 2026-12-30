"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type BarChartDatum = { label: string; primary: number; secondary?: number }

export type BarChartProps = {
  data: BarChartDatum[]
  title: string
  primaryLabel: string
  secondaryLabel?: string
  format?: (value: number) => string
  className?: string
}

function niceMax(value: number) {
  const power = 10 ** Math.floor(Math.log10(value || 1))
  return ([1, 1.5, 2, 3, 4, 5, 7.5, 10].find((n) => n * power >= value) ?? 10) * power
}

/** Paired bars. The last period is highlighted until another one is hovered. */
export function BarChart({ data, title, primaryLabel, secondaryLabel, format = String, className }: BarChartProps) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const max = niceMax(Math.max(...data.flatMap((d) => [d.primary, d.secondary ?? 0])))
  const active = hovered ?? data.length - 1
  const ticks = [max, (max * 2) / 3, max / 3, 0]
  return (
    <figure className={cn("w-full", className)}>
      <div aria-hidden className="relative flex h-56 gap-3">
        <div className="relative w-11 shrink-0 text-[11px] text-muted-foreground tabular-nums">
          {ticks.map((tick, i) => (
            <span key={tick} className="absolute left-0 -translate-y-1/2" style={{ top: `calc((100% - 24px) * ${i / 3})` }}>
              {format(tick)}
            </span>
          ))}
        </div>
        <div className="relative flex min-w-0 flex-1" onPointerLeave={() => setHovered(null)}>
          {ticks.map((tick, i) => (
            <span
              key={tick}
              className={cn("absolute inset-x-0 border-t border-border/70", i < 3 && "border-dashed")}
              style={{ top: `calc((100% - 24px) * ${i / 3})` }}
            />
          ))}
          {data.map((d, i) => (
            <div key={d.label} className="relative flex min-w-0 flex-1 flex-col" onPointerEnter={() => setHovered(i)}>
              <div className="flex min-h-0 flex-1 items-end justify-center gap-0.5 px-[12%]">
                <div
                  className={cn(
                    "max-w-5 flex-1 rounded-t-[4px] transition-colors duration-200",
                    i === active
                      ? "bg-blue-600 dark:bg-blue-500"
                      : "bg-linear-to-t from-blue-200/60 to-blue-400/80 dark:from-blue-900/50 dark:to-blue-700"
                  )}
                  style={{ height: `${(d.primary / max) * 100}%` }}
                />
                {d.secondary !== undefined && (
                  <div
                    className={cn("max-w-5 flex-1 rounded-t-[4px] transition-colors duration-200", i === active ? "bg-foreground/30" : "bg-foreground/10")}
                    style={{ height: `${(d.secondary / max) * 100}%` }}
                  />
                )}
              </div>
              <span className={cn("flex h-6 items-end justify-center truncate text-[11px]", i === active ? "font-medium text-foreground" : "text-muted-foreground")}>
                {d.label}
              </span>
              {hovered === i && (
                <div
                  className={cn(
                    "pointer-events-none absolute top-0 z-10 w-max rounded-lg bg-popover px-2.5 py-2 text-xs text-popover-foreground shadow-lg ring-1 ring-border",
                    i < data.length / 2 ? "left-1/2" : "right-1/2"
                  )}
                >
                  <div className="mb-1 font-medium">{d.label}</div>
                  <Row className="bg-blue-600 dark:bg-blue-500" label={primaryLabel} value={format(d.primary)} />
                  {d.secondary !== undefined && <Row className="bg-foreground/30" label={secondaryLabel} value={format(d.secondary)} />}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <table className="sr-only">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Period</th>
            <th scope="col">{primaryLabel}</th>
            {secondaryLabel && <th scope="col">{secondaryLabel}</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}>
              <th scope="row">{d.label}</th>
              <td>{format(d.primary)}</td>
              {secondaryLabel && <td>{format(d.secondary ?? 0)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}

function Row({ className, label, value }: { className: string; label?: string; value: string }) {
  return (
    <div className="flex items-center gap-2 leading-5">
      <span className={cn("size-1.5 rounded-full", className)} />
      <span className="text-muted-foreground">{label}</span>
      <span className="ml-auto pl-3 font-medium tabular-nums">{value}</span>
    </div>
  )
}
