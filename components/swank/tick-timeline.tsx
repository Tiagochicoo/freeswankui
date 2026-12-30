"use client"

import * as React from "react"

import { ChartTip, useReadout } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type TickPhase = { label: string; length: number; tone: keyof typeof fills }

const fills = { soft: "bg-brand-500/35", solid: "bg-brand-600 dark:bg-brand-500", quiet: "bg-foreground/25", late: "bg-red-600 dark:bg-red-500" }

export type TickTimelineProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Describes the bar for screen readers. */
  label: string
  /** Phases in order. What is left over stays empty. */
  phases: TickPhase[]
  /** Length of the whole bar, in the same unit as the phases. */
  total: number
  /** Draws a mark at this point. */
  marker?: number
  ticks?: number
  /** Names the phases under the bar. */
  legend?: boolean
  /** Writes a length in the readout. */
  format?: (length: number) => string
}

const count = (length: number) => `${Number(length.toFixed(1))} ${length === 1 ? "day" : "days"}`

/** Point at a phase, or focus the bar and use the arrow keys, to read it. */
export function TickTimeline({ label, phases, total, marker, ticks = 56, legend, format = count, className, ...props }: TickTimelineProps) {
  const real = phases.filter((phase) => phase.length > 0)
  const { at, setAt, plot } = useReadout(real.length)
  const ends: number[] = []
  for (const phase of real) ends.push((ends.at(-1) ?? 0) + phase.length)
  const phaseAt = (point: number) => ends.findIndex((end) => point < end)
  const find = (event: React.PointerEvent) => {
    const box = event.currentTarget.getBoundingClientRect()
    const i = phaseAt(((event.clientX - box.left) / box.width) * total)
    setAt(i < 0 ? null : i)
  }
  const start = (i: number) => ends[i - 1] ?? 0
  return (
    <div className={cn("w-full text-xs", className)} {...props}>
      <div
        role="group"
        aria-roledescription="timeline"
        aria-label={`${label}: ${real.map((phase) => `${phase.label} ${format(phase.length)}`).join(", ")}`}
        {...plot}
        onPointerDown={find}
        onPointerMove={find}
        className="relative flex h-5 w-full touch-pan-y gap-[2px] rounded-[2px] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
      >
        {Array.from({ length: ticks }, (_, i) => {
          const phase = phaseAt(((i + 0.5) / ticks) * total)
          return (
            <span
              key={i}
              style={{ transitionDelay: at === null ? `${i * 5}ms` : "0ms" }}
              className={cn(
                "flex-1 rounded-[1px] transition-[background-color,opacity,scale] duration-300 ease-out motion-safe:starting:scale-y-0 motion-reduce:transition-none",
                phase < 0 ? "my-1 bg-foreground/10" : fills[real[phase].tone],
                at !== null && phase !== at && "opacity-35"
              )}
            />
          )
        })}
        {marker !== undefined && (
          <span
            className="absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded-full bg-foreground ring-2 ring-card transition-[left] duration-300 motion-reduce:transition-none"
            style={{ left: `${Math.min(100, Math.max(0, (marker / total) * 100))}%` }}
          />
        )}
        {at !== null && (
          <ChartTip
            y={0}
            x={Math.min(100, ((start(at) + real[at].length / 2) / total) * 100)}
            title={real[at].label}
            value={format(real[at].length)}
          />
        )}
      </div>
      {legend && (
        <ul aria-hidden className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
          {real.map((phase, i) => (
            <li key={i} className={cn("flex items-center gap-1.5 transition-colors", at === i && "text-foreground")}>
              <span className={cn("h-2.5 w-[3px] rounded-[1px]", fills[phase.tone])} />
              {phase.label}
            </li>
          ))}
        </ul>
      )}
      <span aria-live="polite" className="sr-only">
        {at !== null && `${real[at].label}: ${format(real[at].length)}`}
      </span>
    </div>
  )
}
