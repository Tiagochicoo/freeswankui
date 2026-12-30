"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type BreakdownPart = { label: string; /** One value per period. */ values: Record<string, number>; tone?: Tone }

export function CompactBreakdown({
  title,
  periods,
  parts,
  format = (value) => value.toLocaleString("en-US"),
  className,
}: {
  title: string
  periods: string[]
  parts: BreakdownPart[]
  format?: (value: number) => string
  className?: string
}) {
  const [period, setPeriod] = React.useState(periods[0])
  const order: Tone[] = ["blue", "green", "violet", "amber", "red", "gray"]
  const total = parts.reduce((sum, part) => sum + part.values[period], 0)
  const colored = parts.map((part, i) => ({ ...part, tone: part.tone ?? order[i % order.length], value: part.values[period] }))
  const ranked = [...colored].sort((a, b) => b.value - a.value)
  return (
    <section className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-muted-foreground">{title}</h3>
          <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] tabular-nums">{format(total)}</p>
        </div>
        <SegmentedControl label="Period" options={periods} value={period} onValueChange={setPeriod} />
      </div>
      <div aria-hidden className="mt-4 flex h-2 gap-0.5">
        {colored.map((part) => (
          <span
            key={part.label}
            className={cn("rounded-full transition-[width] duration-500 motion-reduce:transition-none", tones[part.tone].solid)}
            style={{ width: `${(total ? part.value / total : 0) * 100}%` }}
          />
        ))}
      </div>
      <ul className="relative mt-3" style={{ height: parts.length * 30 }}>
        {colored.map((part) => (
          <li
            key={part.label}
            className="absolute inset-x-0 flex h-7.5 items-center gap-2 transition-transform duration-500 motion-reduce:transition-none"
            style={{ transform: `translateY(${ranked.indexOf(part) * 30}px)` }}
          >
            <span aria-hidden className={cn("size-2 rounded-full", tones[part.tone].solid)} />
            <span className="min-w-0 truncate">{part.label}</span>
            <span className="ml-auto text-muted-foreground tabular-nums">{Math.round((total ? part.value / total : 0) * 100)}%</span>
            <span className="w-18 text-right font-medium tabular-nums">{format(part.value)}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
