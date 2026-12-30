"use client"

import { SwankButton } from "@/components/swank/button"
import { Sparkline } from "@/components/swank/sparkline"
import { cn } from "@/lib/utils"

export type UsagePart = { label: string; value: number }
const partColors = ["bg-brand-600 dark:bg-brand-500", "bg-[var(--series-2,var(--color-teal-500))]", "bg-[var(--series-3,var(--color-violet-500))]", "bg-[var(--series-4,var(--color-amber-500))]", "bg-foreground/40"]

export function UsageMeter({
  title,
  parts,
  limit,
  unit = "credits",
  resets,
  daily,
  onUpgrade,
  className,
}: {
  title: string
  /** What used it up, largest first. */ parts: UsagePart[]
  limit: number
  unit?: string
  /** When the limit starts over, such as "Resets January 1". */ resets?: string
  /** Use per day, for the trend. */ daily?: number[]
  onUpgrade?: () => void
  className?: string
}) {
  const used = parts.reduce((sum, part) => sum + part.value, 0)
  const share = limit ? used / limit : 0
  const over = share > 1
  // Past the limit the parts share the whole bar.
  const full = Math.max(used, limit, 1)
  const near = share >= 0.8
  return (
    <section className={cn("w-full max-w-sm rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-muted-foreground">{title}</h3>
          <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] tabular-nums">
            {used.toLocaleString("en-US")}
            <span className="ml-1 text-[13px] font-normal tracking-normal text-muted-foreground">
              of {limit.toLocaleString("en-US")} {unit}
            </span>
          </p>
        </div>
        {daily && <Sparkline values={daily} label="Use per day" />}
      </div>
      <div
        role="meter"
        aria-label={title}
        aria-valuenow={Math.min(used, limit)}
        aria-valuetext={`${used.toLocaleString("en-US")} of ${limit.toLocaleString("en-US")} ${unit}`}
        aria-valuemin={0}
        aria-valuemax={limit}
        className="mt-4 flex h-2 gap-0.5 overflow-hidden rounded-full bg-foreground/10"
      >
        {parts.map((part, i) => (
          <span
            key={part.label}
            className={cn("h-full transition-[width] duration-500", partColors[i % partColors.length])}
            style={{ width: `${(part.value / full) * 100}%` }}
          />
        ))}
      </div>
      <ul className="mt-3 space-y-1.5">
        {parts.map((part, i) => (
          <li key={part.label} className="flex items-center gap-2">
            <span aria-hidden className={cn("size-2 rounded-full", partColors[i % partColors.length])} />
            {part.label}
            <span className="ml-auto text-muted-foreground tabular-nums">{part.value.toLocaleString("en-US")}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/70 pt-3">
        <span
          className={cn(
            "text-xs",
            over ? "font-medium text-red-700 dark:text-red-400" : near ? "font-medium text-amber-800 dark:text-amber-400" : "text-muted-foreground"
          )}
        >
          {over ? `${(used - limit).toLocaleString("en-US")} over the limit. ` : near ? `${Math.max(0, Math.round((1 - share) * 100))}% left. ` : ""}
          {resets}
        </span>
        {onUpgrade && (
          <SwankButton size="sm" variant={near ? "primary" : "outline"} onClick={onUpgrade}>
            {near ? "Raise the limit" : "Manage"}
          </SwankButton>
        )}
      </div>
    </section>
  )
}
