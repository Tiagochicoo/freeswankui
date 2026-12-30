"use client"

import * as React from "react"
import { Check } from "lucide-react"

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
  onUndo,
  className,
}: {
  title: string
  detail: string
  metrics: string[]
  /** The first one is the original. */ variants: Variant[]
  /** How sure the result is, in percent. */ confidence: number
  winner?: string
  onPick: (name: string) => void
  /** Adds a way back after picking. */ onUndo?: () => void
  className?: string
}) {
  const [metric, setMetric] = React.useState(metrics[0])
  const [marked, setMarked] = React.useState<string>()
  const group = React.useId()
  const best = Math.max(...variants.map((variant) => variant.rates[metric]))
  const base = variants[0].rates[metric]
  const leader = variants.find((variant) => variant.rates[metric] === best) ?? variants[0]
  const chosen = winner ?? marked ?? leader.name
  const sure = confidence >= 95
  return (
    <section className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-medium">{title}</h3>
            <p className="mt-0.5 text-muted-foreground">{detail}</p>
          </div>
          <Badge tone={winner ? "green" : "blue"} dot={winner ? true : "live"}>
            {winner ? "Decided" : "Running"}
          </Badge>
        </div>
        <SegmentedControl className="mt-4" label="Metric" options={metrics} value={metric} onValueChange={setMetric} />
        <fieldset disabled={Boolean(winner)} className="mt-3 min-w-0 space-y-2">
          <legend className="sr-only">Variants</legend>
          {variants.map((variant, i) => {
            const rate = variant.rates[metric]
            const lift = base ? (rate / base - 1) * 100 : 0
            const on = chosen === variant.name
            return (
              <label
                key={variant.name}
                className={cn(
                  "relative block rounded-xl p-3 ring-1 ring-border/70 transition-[opacity,background-color,box-shadow] has-focus-visible:ring-2 has-focus-visible:ring-ring",
                  !winner && "cursor-pointer hover:bg-muted/40",
                  on && !winner && "ring-foreground/30",
                  on && winner && "bg-emerald-500/6 ring-emerald-500/40",
                  winner && !on && "opacity-55"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name={group}
                    checked={on}
                    onChange={() => setMarked(variant.name)}
                    aria-label={`${variant.name}, ${rate}% ${metric}`}
                    className="absolute size-0 appearance-none outline-none"
                  />
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-4 shrink-0 items-center justify-center rounded-full ring-1 ring-foreground/25 transition-colors ring-inset",
                      on && (winner ? "bg-emerald-600 text-white ring-0" : "bg-foreground text-background ring-0")
                    )}
                  >
                    {on && <Check strokeWidth={3} className="size-2.5" />}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-medium">{variant.name}</span>
                  <Sparkline values={variant.trend} className={cn("h-5 w-14", rate < best && "text-foreground/40 dark:text-foreground/40")} />
                  <span className="min-w-11 text-right font-semibold tabular-nums">{rate}%</span>
                  <span
                    className={cn(
                      "min-w-12 text-right tabular-nums",
                      i === 0 || !lift
                        ? "text-muted-foreground"
                        : lift > 0
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-red-700 dark:text-red-400"
                    )}
                  >
                    {i === 0 ? "original" : `${lift > 0 ? "+" : lift < 0 ? "−" : ""}${Math.abs(lift).toFixed(1)}%`}
                  </span>
                </span>
                <span aria-hidden className="mt-3 block h-1.5 overflow-hidden rounded-full bg-foreground/8">
                  <span
                    className={cn(
                      "block h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none",
                      rate === best ? "bg-blue-600 dark:bg-blue-500" : "bg-foreground/30"
                    )}
                    style={{ width: `${best ? (rate / best) * 100 : 0}%` }}
                  />
                </span>
              </label>
            )
          })}
        </fieldset>
        <div className="mt-4 flex items-center gap-3 text-xs">
          <span className="text-muted-foreground">Not by chance</span>
          <span
            role="meter"
            aria-label="How sure the result is"
            aria-valuenow={confidence}
            aria-valuemin={0}
            aria-valuemax={100}
            className="relative block h-1.5 flex-1 rounded-full bg-foreground/8"
          >
            <span
              className={cn("block h-full rounded-full", sure ? "bg-emerald-600 dark:bg-emerald-500" : "bg-amber-500")}
              style={{ width: `${Math.max(0, Math.min(100, confidence))}%` }}
            />
            {/* The usual bar for calling it. */}
            <span title="95%" className="absolute -inset-y-1 left-[95%] w-px bg-foreground/60" />
          </span>
          <span className="font-medium tabular-nums">{confidence}%</span>
        </div>
      </div>
      <footer className="flex min-h-13 items-center justify-between gap-3 border-t border-border/70 px-4 py-2.5">
        <p role="status" className="min-w-0 text-xs text-pretty text-muted-foreground">
          {winner
            ? `Everyone now sees ${winner}.`
            : !sure
              ? "Wait for 95% before you decide."
              : leader === variants[0]
                ? "The original is still ahead."
                : `${leader.name} is ahead.`}
        </p>
        {!winner ? (
          <SwankButton size="sm" variant={sure ? "primary" : "outline"} className="max-w-48 min-w-0" onClick={() => onPick(chosen)}>
            <span className="truncate">Use {chosen}</span>
          </SwankButton>
        ) : (
          onUndo && (
            <SwankButton size="sm" variant="ghost" onClick={onUndo}>
              Undo
            </SwankButton>
          )
        )}
      </footer>
    </section>
  )
}
