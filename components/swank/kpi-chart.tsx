import * as React from "react"
import { ArrowDown, ArrowUp } from "lucide-react"

import { LineChart, type LineChartProps } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type KpiChartProps = Omit<LineChartProps, "bare"> & {
  value: string
  /** Percent change. */ change?: number
  comparison?: string
  /** Set when a rise is bad news, such as spending. */ invert?: boolean
  action?: React.ReactNode
}

export function KpiChart({ title, value, change, comparison, invert, action, className, ...chart }: KpiChartProps) {
  const up = (change ?? 0) >= 0
  const Arrow = up ? ArrowUp : ArrowDown
  return (
    <section className={cn("w-full rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70", className)}>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[13px] text-muted-foreground">{title}</h3>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="text-[26px] leading-8 font-semibold tracking-[-0.03em] tabular-nums">{value}</span>
            {change !== undefined && (
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 self-center rounded-md px-1.5 py-0.5 text-xs font-medium tabular-nums",
                  up !== Boolean(invert)
                    ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                    : "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                )}
              >
                <Arrow aria-hidden className="size-3" />
                <span className="sr-only">{up ? "Up" : "Down"}</span>
                {Math.abs(change)}%
              </span>
            )}
          </p>
          {comparison && <p className="mt-0.5 text-xs text-muted-foreground">{comparison}</p>}
        </div>
        {action}
      </div>
      <LineChart title={title} {...chart} />
    </section>
  )
}
