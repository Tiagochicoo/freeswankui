"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type PixelChartProps = {
  title: string
  data: { label: string; value: number }[]
  /** Squares per column. */ rows?: number
  format?: (value: number) => string
  className?: string
}

export function PixelChart({ title, data, rows = 14, format = (value) => value.toLocaleString("en-US"), className }: PixelChartProps) {
  const [at, setAt] = React.useState<number>()
  const max = Math.max(...data.map((d) => d.value)) * 1.05
  const active = at ?? data.length - 1
  return (
    <figure className={cn("w-full text-[11px]", className)}>
      <figcaption className="mb-4 flex items-baseline gap-2">
        <span className="text-2xl font-semibold tracking-[-0.02em] tabular-nums">{format(data[active].value)}</span>
        <span className="text-[13px] text-muted-foreground">
          {title}, {data[active].label}
        </span>
      </figcaption>
      <div className="flex gap-1" onPointerLeave={() => setAt(undefined)}>
        {data.map((d, i) => {
          const filled = Math.round((d.value / max) * rows)
          return (
            <button
              key={d.label}
              type="button"
              aria-label={`${d.label}: ${format(d.value)}`}
              onPointerEnter={() => setAt(i)}
              onFocus={() => setAt(i)}
              onBlur={() => setAt(undefined)}
              className="group flex min-w-0 flex-1 cursor-default flex-col items-stretch gap-0.5 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {Array.from({ length: rows }, (_, r) => {
                const level = rows - r
                return (
                  <span
                    key={r}
                    className={cn(
                      "h-2 rounded-[2px] transition-colors",
                      level > filled ? "bg-foreground/5" : i === active ? "bg-blue-600 dark:bg-blue-500" : "bg-blue-600/35 dark:bg-blue-500/40"
                    )}
                    style={level <= filled && i !== active ? { opacity: 0.45 + (level / filled) * 0.55 } : undefined}
                  />
                )
              })}
              <span className={cn("mt-1.5 truncate text-center", i === active ? "font-medium" : "text-muted-foreground")}>{d.label}</span>
            </button>
          )
        })}
      </div>
    </figure>
  )
}
