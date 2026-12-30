"use client"

import * as React from "react"
import { ArrowDown, ArrowUp } from "lucide-react"

import { Sparkline } from "@/components/swank/sparkline"
import { cn } from "@/lib/utils"

export type StatCardProps = React.ComponentProps<"div"> & {
  label: string
  value: string
  /** Percent change. Its sign picks the arrow. */
  change?: number
  comparison?: string
  /** Set when a rise is bad news, such as spending. */
  invert?: boolean
  trend?: number[]
  /** Makes the trend readable: pointing at it shows that value, written this way. */
  formatTrend?: (value: number) => string
  /** One label per trend value, shown with it, such as a day. */
  trendLabels?: string[]
}

export function StatCard({ label, value, change, comparison, invert, trend, formatTrend, trendLabels, className, ...props }: StatCardProps) {
  const [active, setActive] = React.useState<number | null>(null)
  const reading = active !== null && trend && formatTrend ? formatTrend(trend[active]) : undefined
  const [whole, cents] = (reading ?? value).split(/(?=\.\d+$)/)
  const up = (change ?? 0) >= 0
  const good = up !== Boolean(invert)
  const Arrow = up ? ArrowUp : ArrowDown
  return (
    <div className={cn("min-w-0 p-4", className)} {...props}>
      <div className="flex h-6 items-center justify-between gap-2">
        <span className="truncate text-[13px] text-muted-foreground">{label}</span>
        {trend && (
          <Sparkline className="max-sm:in-data-stats:hidden" values={trend} {...(formatTrend ? { active, onActiveChange: setActive } : {})} />
        )}
      </div>
      <div className="mt-2 text-[26px] leading-8 font-medium tracking-[-0.03em] tabular-nums">
        {whole}
        {cents && <span className="text-muted-foreground/70">{cents}</span>}
      </div>
      {reading !== undefined ? (
        <div className="mt-1.5 h-4 truncate text-xs text-muted-foreground">{trendLabels?.[active!]}</div>
      ) : (
        change !== undefined && (
          <div className="mt-1.5 flex h-4 items-center gap-1.5 text-xs">
            <span
              className={cn(
                "inline-flex items-center gap-0.5 font-medium tabular-nums",
                !change ? "text-muted-foreground" : good ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"
              )}
            >
              {change !== 0 && (
                <>
                  <Arrow aria-hidden className="size-3" />
                  <span className="sr-only">{up ? "Up" : "Down"}</span>
                </>
              )}
              {Math.abs(change)}%
            </span>
            {comparison && <span className="truncate text-muted-foreground">{comparison}</span>}
          </div>
        )
      )}
    </div>
  )
}

/** Puts several StatCards in one hairline-divided card. Two by two on phones. */
export function StatGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-stats
      className={cn(
        "grid rounded-2xl shadow-xs ring-1 ring-border/70 sm:auto-cols-fr sm:grid-flow-col sm:divide-x sm:divide-border/70 sm:bg-card",
        // Two by two on phones, with the gaps as hairlines and no room for the trends.
        "max-sm:grid-cols-2 max-sm:gap-px max-sm:overflow-hidden max-sm:bg-border/70 max-sm:*:bg-card max-sm:*:p-3.5 max-sm:*:last:odd:col-span-2",
        className
      )}
      {...props}
    />
  )
}
