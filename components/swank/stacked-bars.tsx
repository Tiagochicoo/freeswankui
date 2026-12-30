"use client"

import * as React from "react"

import { niceCeil, type Series, seriesColors } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type StackedBarsProps = { title: string; labels: string[]; series: Series[]; format?: (value: number) => string; className?: string }

/** Press a legend entry to hide that part. */
export function StackedBars({ title, labels, series, format = (value) => value.toLocaleString("en-US"), className }: StackedBarsProps) {
  const [at, setAt] = React.useState<number>()
  const [hidden, setHidden] = React.useState<string[]>([])
  const parts = series.map((s, i) => ({ ...s, color: s.color ?? seriesColors[i % seriesColors.length] }))
  const live = parts.filter((s) => !hidden.includes(s.label))
  const max = niceCeil(Math.max(1, ...labels.map((_, i) => live.reduce((sum, s) => sum + s.values[i], 0))))
  return (
    <figure className={cn("w-full text-xs", className)}>
      <figcaption className="mb-4 flex flex-wrap gap-x-4 gap-y-1">
        <span className="sr-only">{title}</span>
        {parts.map((s) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={!hidden.includes(s.label)}
            onClick={() => setHidden(hidden.includes(s.label) ? hidden.filter((h) => h !== s.label) : [...hidden, s.label])}
            className="flex items-center gap-1.5 rounded text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[pressed=false]:line-through aria-[pressed=false]:opacity-50"
          >
            <span aria-hidden className="size-2 rounded-full" style={{ background: s.color }} />
            {s.label}
          </button>
        ))}
      </figcaption>
      <div className="flex h-48 gap-3">
        <div aria-hidden className="flex flex-col justify-between pb-6 text-[11px] text-muted-foreground tabular-nums">
          {[1, 0.5, 0].map((n) => (
            <span key={n} className="h-0 -translate-y-1/2">
              {format(max * n)}
            </span>
          ))}
        </div>
        <div className="relative flex min-w-0 flex-1 gap-[2%]" onPointerLeave={() => setAt(undefined)}>
          {[0, 50, 100].map((n) => (
            <span
              key={n}
              aria-hidden
              className={cn("absolute inset-x-0 border-t border-border/70", n < 100 && "border-dashed")}
              style={{ top: `calc((100% - 24px) * ${n / 100})` }}
            />
          ))}
          {labels.map((label, i) => {
            const total = live.reduce((sum, s) => sum + s.values[i], 0)
            return (
              <button
                key={label}
                type="button"
                aria-label={`${label}: ${format(total)}. ${live.map((s) => `${s.label} ${format(s.values[i])}`).join(", ")}`}
                onPointerEnter={() => setAt(i)}
                onFocus={() => setAt(i)}
                onBlur={() => setAt(undefined)}
                className="relative flex min-w-0 flex-1 cursor-default flex-col rounded outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex min-h-0 w-full flex-1 flex-col-reverse items-center gap-0.5">
                  {live.map((s) => (
                    <span
                      key={s.label}
                      className={cn(
                        "w-full max-w-9 rounded-[3px] transition-[height,opacity] duration-300",
                        at !== undefined && at !== i && "opacity-45"
                      )}
                      style={{ height: `${(s.values[i] / max) * 100}%`, background: s.color }}
                    />
                  ))}
                </span>
                <span className="h-6 w-full truncate pt-2 text-center text-[11px] leading-4 text-muted-foreground">{label}</span>
                {at === i && (
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute top-0 z-10 w-max rounded-lg bg-popover px-2.5 py-2 text-left text-popover-foreground shadow-lg ring-1 ring-border",
                      i < labels.length / 2 ? "left-full" : "right-full"
                    )}
                  >
                    <span className="mb-1 flex justify-between gap-4 font-medium">
                      {label}
                      <span className="tabular-nums">{format(total)}</span>
                    </span>
                    {live.map((s) => (
                      <span key={s.label} className="flex items-center gap-2 leading-5">
                        <span className="size-1.5 rounded-full" style={{ background: s.color }} />
                        <span className="text-muted-foreground">{s.label}</span>
                        <span className="ml-auto pl-3 tabular-nums">{format(s.values[i])}</span>
                      </span>
                    ))}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </figure>
  )
}
