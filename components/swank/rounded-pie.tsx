"use client"

import * as React from "react"

import { seriesColors } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type RoundedPieProps = {
  title: string
  slices: { label: string; value: number; color?: string }[]
  format?: (value: number) => string
  className?: string
}

export function RoundedPie({ title, slices, format = (value) => value.toLocaleString("en-US"), className }: RoundedPieProps) {
  const [at, setAt] = React.useState<number>()
  const total = slices.reduce((sum, slice) => sum + slice.value, 0)
  const circle = 2 * Math.PI * 40
  const gap = 15
  const starts = slices.map((_, i) => slices.slice(0, i).reduce((sum, slice) => sum + slice.value, 0) / total)
  const color = (i: number) => slices[i].color ?? seriesColors[i % seriesColors.length]
  return (
    <figure className={cn("flex w-full flex-wrap items-center justify-center gap-8 text-[13px]", className)} onPointerLeave={() => setAt(undefined)}>
      <div className="relative size-44 shrink-0">
        <svg aria-hidden viewBox="0 0 100 100" className="-rotate-90">
          {slices.map((slice, i) => (
            <circle
              key={slice.label}
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke={color(i)}
              strokeWidth={at === i ? 13 : 11}
              strokeLinecap="round"
              strokeDasharray={`${Math.max(0.1, (slice.value / total) * circle - gap)} ${circle}`}
              strokeDashoffset={-(starts[i] * circle + gap / 2)}
              onPointerEnter={() => setAt(i)}
              className={cn("transition-[opacity,stroke-width]", at !== undefined && at !== i && "opacity-35")}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-semibold tracking-[-0.02em] tabular-nums">
            {at === undefined ? format(total) : `${Math.round((slices[at].value / total) * 100)}%`}
          </span>
          <span className="text-xs text-muted-foreground">{at === undefined ? title : slices[at].label}</span>
        </div>
      </div>
      <figcaption>
        <ul aria-label={title} className="space-y-1">
          {slices.map((slice, i) => (
            <li
              key={slice.label}
              onPointerEnter={() => setAt(i)}
              className={cn("flex items-center gap-2 rounded-md px-1.5 py-1 transition-colors", at === i && "bg-muted")}
            >
              <span aria-hidden className="size-2.5 rounded-full" style={{ background: color(i) }} />
              {slice.label}
              <span className="ml-auto pl-6 text-muted-foreground tabular-nums">{format(slice.value)}</span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}
