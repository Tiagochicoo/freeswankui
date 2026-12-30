"use client"

import * as React from "react"

import { fullNumber, seriesColors, useReadout } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type RoundedPieProps = Omit<React.ComponentProps<"figure">, "title"> & {
  title: string
  slices: { label: string; value: number; color?: string }[]
  format?: (value: number) => string
  /** Slices past this number are added up into one called Other. */
  most?: number
}

const round = 2.6
/** One piece of the ring, drawn a little small because its round outline adds the rest back. */
function piece(from: number, to: number) {
  const [inner, outer] = [34 + round, 48 - round]
  const spot = (r: number, a: number) => `${(50 + Math.sin(a) * r).toFixed(3)} ${(50 - Math.cos(a) * r).toFixed(3)}`
  const edge = (r: number) => {
    const pad = (round + 0.75) / r
    const middle = (from + to) / 2
    return to - from > pad * 2 ? [from + pad, to - pad] : [middle - 0.001, middle + 0.001]
  }
  const [a, b] = edge(outer)
  const [c, d] = edge(inner)
  return `M${spot(outer, a)}A${outer} ${outer} 0 ${b - a > Math.PI ? 1 : 0} 1 ${spot(outer, b)}L${spot(inner, d)}A${inner} ${inner} 0 ${d - c > Math.PI ? 1 : 0} 0 ${spot(inner, c)}Z`
}

export function RoundedPie({ title, slices, format = fullNumber, most = 6, className, ...props }: RoundedPieProps) {
  const real = slices.filter((slice) => slice.value > 0)
  const parts = (real.length > most ? real.slice(0, most - 1) : real).map((slice) => ({
    ...slice,
    color: slice.color ?? seriesColors[slices.indexOf(slice) % seriesColors.length],
  }))
  if (real.length > most)
    parts.push({
      label: "Other",
      value: real.slice(most - 1).reduce((sum, slice) => sum + slice.value, 0),
      color: "color-mix(in oklab, var(--foreground) 35%, var(--card))",
    })
  const { at, setAt, plot } = useReadout(parts.length)
  const total = parts.reduce((sum, slice) => sum + slice.value, 0)
  const share = (value: number) => {
    const percent = (value / total) * 100
    return percent > 0 && percent < 1 ? "<1%" : `${Math.round(percent)}%`
  }
  // Tiny slices get enough room to be seen, and the others make way for them.
  const least = 0.17
  const angles = parts.map((slice) => (slice.value / total) * Math.PI * 2)
  const spare = angles.reduce((sum, angle) => sum + Math.max(0, angle - least), 0)
  const missing = angles.reduce((sum, angle) => sum + Math.max(0, least - angle), 0)
  let turn = 0
  const arcs = angles.map((angle) => {
    const from = turn
    turn += angle < least ? least : angle - ((angle - least) / spare) * missing
    return [from, turn]
  })
  const middle = at === null ? format(total) : share(parts[at].value)
  return (
    <figure
      className={cn("flex w-full flex-wrap items-center justify-center gap-x-8 gap-y-5 text-[13px]", className)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setAt(null)}
      {...props}
    >
      <div
        role="group"
        aria-roledescription="chart"
        aria-label={`${title}, ${format(total)}. Use the arrow keys to read each part.`}
        tabIndex={plot.tabIndex}
        onFocus={plot.onFocus}
        onBlur={plot.onBlur}
        onKeyDown={plot.onKeyDown}
        className="relative size-44 shrink-0 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
      >
        <svg aria-hidden viewBox="0 0 100 100" className="overflow-visible">
          {!parts.length && <circle cx="50" cy="50" r="41" fill="none" strokeWidth="14" className="stroke-foreground/6" />}
          {parts.length === 1 && (
            <circle cx="50" cy="50" r="41" fill="none" strokeWidth="14" stroke={parts[0].color} onPointerEnter={() => setAt(0)} />
          )}
          {parts.length > 1 &&
            parts.map((slice, i) => (
              <path
                key={slice.label}
                d={piece(arcs[i][0], arcs[i][1])}
                fill={slice.color}
                stroke={slice.color}
                strokeWidth={round * 2}
                strokeLinejoin="round"
                onPointerEnter={() => setAt(i)}
                onPointerDown={() => setAt(i)}
                style={{ transitionDelay: at === null ? `${i * 40}ms` : "0ms" }}
                className={cn(
                  "origin-[50px_50px] transition-[opacity,scale,d] duration-300 ease-out motion-safe:starting:scale-90 motion-safe:starting:opacity-0 motion-reduce:transition-none",
                  at === i && "scale-104",
                  at !== null && at !== i && "opacity-30"
                )}
              />
            ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span
            className={cn(
              "leading-7 font-semibold tracking-[-0.03em] tabular-nums",
              middle.length > 11 ? "text-[13px]" : middle.length > 8 ? "text-[17px]" : "text-[22px]"
            )}
          >
            {middle}
          </span>
          <span className="max-w-24 truncate text-xs text-muted-foreground">{at === null ? title : parts[at].label}</span>
        </div>
      </div>
      <figcaption className="min-w-48 max-w-72 flex-1">
        {parts.length ? (
          <ul aria-label={title}>
            {parts.map((slice, i) => (
              <li
                key={slice.label}
                onPointerEnter={() => setAt(i)}
                className={cn("flex h-8 items-center gap-2 rounded-lg px-2 transition-colors", at === i && "bg-muted")}
              >
                <span aria-hidden className="size-2 shrink-0 rounded-[3px]" style={{ background: slice.color }} />
                <span className="truncate">{slice.label}</span>
                <span className="ml-auto pl-4 font-medium tabular-nums">{format(slice.value)}</span>
                <span className="w-8 text-right text-muted-foreground tabular-nums">{share(slice.value)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">No data yet</p>
        )}
      </figcaption>
      <span aria-live="polite" className="sr-only">
        {at !== null && `${parts[at].label}: ${format(parts[at].value)}, ${share(parts[at].value)}`}
      </span>
    </figure>
  )
}
