"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type LatencyHour = { label: string; /** Typical time in seconds. */ p50: number; /** 95% of answers are faster than this. */ p95: number }

export function LatencyRange({
  title,
  hours,
  target,
  className,
}: {
  title: string
  hours: LatencyHour[]
  /** Times above this are marked. */ target: number
  className?: string
}) {
  const [at, setAt] = React.useState<number>()
  const shown = hours[at ?? hours.length - 1]
  const max = Math.max(target, ...hours.map((hour) => hour.p95)) * 1.1
  const y = (value: number) => (value / max) * 100
  return (
    <section className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <h3 className="text-muted-foreground">{title}</h3>
      <p className="mt-1 flex items-baseline gap-2">
        <span className="text-2xl font-semibold tracking-[-0.02em] tabular-nums">
          {shown.p50} to {shown.p95}s
        </span>
        <span className="text-muted-foreground">{shown.label}</span>
      </p>
      <div className="relative mt-5 flex h-32 gap-1" onPointerLeave={() => setAt(undefined)}>
        <span aria-hidden className="absolute inset-x-0 border-t border-dashed border-foreground/30" style={{ bottom: `${y(target)}%` }}>
          <span className="absolute right-0 bottom-0.5 text-[11px] text-muted-foreground">{target}s target</span>
        </span>
        {hours.map((hour, i) => (
          <button
            key={hour.label}
            type="button"
            aria-label={`${hour.label}: ${hour.p50} to ${hour.p95} seconds`}
            onPointerEnter={() => setAt(i)}
            onFocus={() => setAt(i)}
            onBlur={() => setAt(undefined)}
            className="relative min-w-0 flex-1 cursor-default rounded outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              className={cn(
                "absolute inset-x-[22%] overflow-hidden rounded-full transition-colors",
                i === (at ?? hours.length - 1) ? "bg-blue-600 dark:bg-blue-500" : "bg-foreground/20"
              )}
              style={{ bottom: `${y(hour.p50)}%`, height: `${y(hour.p95 - hour.p50)}%` }}
            >
              {hour.p95 > target && (
                <span
                  className="absolute inset-x-0 top-0 bg-pink-500"
                  style={{ height: `${((hour.p95 - Math.max(target, hour.p50)) / (hour.p95 - hour.p50)) * 100}%` }}
                />
              )}
            </span>
          </button>
        ))}
      </div>
      <div aria-hidden className="mt-2 flex justify-between text-[11px] text-muted-foreground">
        <span>{hours[0].label}</span>
        <span>{hours.at(-1)!.label}</span>
      </div>
    </section>
  )
}
