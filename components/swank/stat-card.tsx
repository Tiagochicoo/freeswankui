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
}

export function StatCard({ label, value, change, comparison, invert, trend, className, ...props }: StatCardProps) {
  const [whole, cents] = value.split(/(?=\.\d+$)/)
  const up = (change ?? 0) >= 0
  const good = up !== Boolean(invert)
  const Arrow = up ? ArrowUp : ArrowDown
  return (
    <div className={cn("min-w-0 p-4", className)} {...props}>
      <div className="flex h-6 items-center justify-between gap-2">
        <span className="truncate text-[13px] text-muted-foreground">{label}</span>
        {trend && <Sparkline values={trend} />}
      </div>
      <div className="mt-2 text-[26px] leading-8 font-medium tracking-[-0.03em] tabular-nums">
        {whole}
        {cents && <span className="text-muted-foreground/70">{cents}</span>}
      </div>
      {change !== undefined && (
        <div className="mt-1.5 flex items-center gap-1.5 text-xs">
          <span
            className={cn(
              "inline-flex items-center gap-0.5 font-medium tabular-nums",
              good ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"
            )}
          >
            <Arrow aria-hidden className="size-3" />
            <span className="sr-only">{up ? "Up" : "Down"}</span>
            {Math.abs(change)}%
          </span>
          {comparison && <span className="truncate text-muted-foreground">{comparison}</span>}
        </div>
      )}
    </div>
  )
}

/** Puts several StatCards in one hairline-divided card. */
export function StatGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid divide-y divide-border/70 rounded-2xl bg-card shadow-xs ring-1 ring-border/70 sm:auto-cols-fr sm:grid-flow-col sm:divide-x sm:divide-y-0",
        className
      )}
      {...props}
    />
  )
}
