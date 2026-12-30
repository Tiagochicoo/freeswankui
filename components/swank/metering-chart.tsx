"use client"

import * as React from "react"

import { Badge } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export function MeteringChart({
  title,
  days,
  live,
  format = (value) => value.toLocaleString("en-US"),
  className,
}: {
  title: string
  days: { label: string; value: number }[]
  /** Marks the last bar as still counting. */ live?: boolean
  format?: (value: number) => string
  className?: string
}) {
  const [at, setAt] = React.useState<number>()
  const max = Math.max(...days.map((day) => day.value)) * 1.08
  const total = days.reduce((sum, day) => sum + day.value, 0)
  return (
    <section className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-muted-foreground">{at === undefined ? title : days[at].label}</h3>
          <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] tabular-nums">{format(at === undefined ? total : days[at].value)}</p>
        </div>
        {live && (
          <Badge tone="green" dot="live">
            Real-time
          </Badge>
        )}
      </div>
      <div className="mt-5 flex h-32 items-end gap-1" onPointerLeave={() => setAt(undefined)}>
        {days.map((day, i) => (
          <button
            key={day.label}
            type="button"
            aria-label={`${day.label}: ${format(day.value)}`}
            onPointerEnter={() => setAt(i)}
            onFocus={() => setAt(i)}
            onBlur={() => setAt(undefined)}
            className="flex h-full min-w-0 flex-1 cursor-default items-end rounded outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              className={cn(
                "block w-full rounded-[4px] transition-[height,opacity] duration-500",
                at !== undefined && at !== i && "opacity-40",
                live && i === days.length - 1 && "animate-pulse motion-reduce:animate-none"
              )}
              style={{
                height: `${(day.value / max) * 100}%`,
                background: `linear-gradient(to top, color-mix(in oklab, var(--color-blue-500) ${100 - (i / days.length) * 100}%, var(--color-violet-500)), color-mix(in oklab, var(--color-sky-300) ${100 - (i / days.length) * 100}%, var(--color-fuchsia-300)))`,
              }}
            />
          </button>
        ))}
      </div>
      <div aria-hidden className="mt-2 flex justify-between text-[11px] text-muted-foreground">
        <span>{days[0].label}</span>
        <span>{days.at(-1)!.label}</span>
      </div>
    </section>
  )
}
