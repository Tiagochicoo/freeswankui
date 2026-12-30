"use client"

import * as React from "react"

import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Sparkline } from "@/components/swank/sparkline"
import { cn } from "@/lib/utils"

export type Variant = { name: string; /** One rate per metric, in percent. */ rates: Record<string, number>; trend: number[] }

export function ExperimentCard({
  title,
  detail,
  metrics,
  variants,
  confidence,
  winner,
  onPick,
  className,
}: {
  title: string
  detail: string
  metrics: string[]
  /** The first one is the original. */ variants: Variant[]
  /** How sure the result is, in percent. */ confidence: number
  winner?: string
  onPick: (name: string) => void
  className?: string
}) {
  const [metric, setMetric] = React.useState(metrics[0])
  const best = Math.max(...variants.map((variant) => variant.rates[metric]))
  const base = variants[0].rates[metric]
  return (
    <section className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-medium">{title}</h3>
          <p className="text-muted-foreground">{detail}</p>
        </div>
        <Badge tone={winner ? "green" : "blue"} dot={winner ? true : "live"}>
          {winner ? "Decided" : "Running"}
        </Badge>
      </div>
      <SegmentedControl className="mt-4" label="Metric" options={metrics} value={metric} onValueChange={setMetric} />
      <ul className="mt-3 space-y-2">
        {variants.map((variant, i) => {
          const rate = variant.rates[metric]
          const lift = ((rate / base - 1) * 100).toFixed(1)
          return (
            <li
              key={variant.name}
              className={cn(
                "rounded-xl p-3 ring-1 ring-border/70 transition-opacity",
                winner === variant.name && "bg-emerald-500/6 ring-emerald-500/40",
                winner && winner !== variant.name && "opacity-55"
              )}
            >
              <div className="flex items-center gap-3">
                <span className="font-medium">{variant.name}</span>
                <Sparkline values={variant.trend} className="ml-auto h-5 w-14" />
                <span className="w-12 text-right font-semibold tabular-nums">{rate}%</span>
                <span
                  className={cn(
                    "w-12 text-right tabular-nums",
                    i === 0
                      ? "text-muted-foreground"
                      : Number(lift) >= 0
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-red-700 dark:text-red-400"
                  )}
                >
                  {i === 0 ? "base" : `${Number(lift) > 0 ? "+" : ""}${lift}%`}
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-3">
                <span aria-hidden className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/8">
                  <span
                    className={cn(
                      "block h-full rounded-full transition-[width] duration-500",
                      rate === best ? "bg-blue-600 dark:bg-blue-500" : "bg-foreground/30"
                    )}
                    style={{ width: `${(rate / best) * 100}%` }}
                  />
                </span>
                <SwankButton size="sm" variant="ghost" disabled={Boolean(winner)} onClick={() => onPick(variant.name)}>
                  {winner === variant.name ? "Winner" : "Pick"}
                </SwankButton>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">
        {confidence}% sure this is not chance.{confidence < 95 && " Wait for 95% before you pick."}
      </p>
    </section>
  )
}
