import * as React from "react"

import { LineChart, type LineChartProps } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type KpiChartProps = Omit<LineChartProps, "bare"> & {
  value: string
  /** Percent change. */ change?: number
  comparison?: string
  action?: React.ReactNode
}

export function KpiChart({ title, value, change, comparison, action, className, ...chart }: KpiChartProps) {
  return (
    <section className={cn("w-full rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70", className)}>
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[13px] text-muted-foreground">{title}</h3>
          <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] tabular-nums">{value}</p>
          {change !== undefined && (
            <p className="mt-1 text-xs text-muted-foreground">
              <span
                className={cn(
                  "font-medium tabular-nums",
                  change >= 0 ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"
                )}
              >
                {change >= 0 ? "+" : ""}
                {change}%
              </span>{" "}
              {comparison}
            </p>
          )}
        </div>
        {action}
      </div>
      <LineChart title={title} {...chart} />
    </section>
  )
}
