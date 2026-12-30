"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type ContributionChartProps = {
  title: string
  /** One number per day, oldest first. */ values: number[]
  /** The last day shown. */ end: Date
  view?: "grid" | "bars"
  className?: string
}

const shades = ["bg-foreground/6", "bg-emerald-500/30", "bg-emerald-500/55", "bg-emerald-500/80", "bg-emerald-600 dark:bg-emerald-400"]
const tops = [
  "var(--color-neutral-500)",
  "var(--color-emerald-300)",
  "var(--color-emerald-400)",
  "var(--color-emerald-500)",
  "var(--color-emerald-600)",
]

export function ContributionChart({ title, values, end, view = "grid", className }: ContributionChartProps) {
  const [hover, setHover] = React.useState<string>()
  const max = Math.max(1, ...values)
  const days = values.map((value, i) => ({
    value,
    date: new Date(end.getFullYear(), end.getMonth(), end.getDate() - values.length + 1 + i),
    level: value === 0 ? 0 : Math.ceil((value / max) * 4),
  }))
  const lead = days[0].date.getDay()
  const weeks = Math.ceil((days.length + lead) / 7)
  const say = (day: (typeof days)[number]) => `${day.value} on ${day.date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
  const total = values.reduce((a, b) => a + b, 0)
  return (
    <figure className={cn("w-full text-[13px]", className)}>
      <figcaption className="mb-3 flex justify-between">
        <span>
          <span className="font-semibold tabular-nums">{total.toLocaleString("en-US")}</span> {title}
        </span>
        <span className="text-muted-foreground">{hover}</span>
      </figcaption>
      <div className="overflow-x-auto pb-1" onPointerLeave={() => setHover(undefined)}>
        {view === "grid" ? (
          <div role="img" aria-label={`${total} ${title}`} className="grid min-w-[620px] grid-flow-col grid-rows-7 gap-[3px]">
            {Array.from({ length: lead }, (_, i) => (
              <span key={`b${i}`} />
            ))}
            {days.map((day, i) => (
              <span
                key={i}
                onPointerEnter={() => setHover(say(day))}
                className={cn("aspect-square rounded-[3px] ring-foreground/50 hover:ring-1", shades[day.level])}
              />
            ))}
          </div>
        ) : (
          <svg role="img" aria-label={`${total} ${title}`} viewBox={`0 0 ${weeks * 8 + 60} ${weeks * 1.6 + 70}`} className="min-w-[620px]">
            {days.map((day, i) => {
              const week = Math.floor((i + lead) / 7)
              const row = (i + lead) % 7
              const x = week * 8 + (6 - row) * -5 + 40
              const y = week * 1.6 + row * 4 + 32
              const h = 1 + (day.value / max) * 28
              const c = tops[day.level]
              return (
                <g key={i} onPointerEnter={() => setHover(say(day))} style={{ ["--c" as string]: c }}>
                  <path d={`M${x} ${y - h} l7 1.4 v${h} l-7 -1.400 Z`} fill="var(--c)" />
                  <path d={`M${x + 7} ${y - h + 1.4} l4.400 -3.500 v${h} l-4.400 3.500 Z`} fill="color-mix(in oklab, var(--c), black 28%)" />
                  <path d={`M${x} ${y - h} l4.400 -3.500 l7 1.400 l-4.400 3.500 Z`} fill="color-mix(in oklab, var(--c), white 28%)" />
                </g>
              )
            })}
          </svg>
        )}
      </div>
      {view === "grid" && (
        <div aria-hidden className="mt-2 flex items-center justify-end gap-1 text-[11px] text-muted-foreground">
          Less
          {shades.map((shade) => (
            <span key={shade} className={cn("size-2.5 rounded-[3px]", shade)} />
          ))}
          More
        </div>
      )}
    </figure>
  )
}
