"use client"

import * as React from "react"

import { seriesColors, useReadout } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type RadialBar = { label: string; value: number; /** What a full ring stands for. */ max: number; color?: string }

export type RadialBarsProps = Omit<React.ComponentProps<"figure">, "title"> & {
  title: string
  /** Two to five rings, the first on the outside. */
  bars: RadialBar[]
  format?: (value: number) => string
}

export function RadialBars({ title, bars, format = (value) => value.toLocaleString("en-US"), className, ...props }: RadialBarsProps) {
  const { at, setAt, plot } = useReadout(bars.length)
  const width = Math.min(9, 32 / bars.length)
  const color = (i: number) => bars[i].color ?? seriesColors[i % seriesColors.length]
  const share = (bar: RadialBar) => (bar.max ? bar.value / bar.max : 0)
  const overall = bars.reduce((sum, bar) => sum + Math.min(1, share(bar)), 0) / (bars.length || 1)
  const shown = at === null ? overall : share(bars[at])
  return (
    <figure
      className={cn("flex w-full flex-wrap items-center justify-center gap-x-7 gap-y-5 text-[13px]", className)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setAt(null)}
      {...props}
    >
      <div
        role="group"
        aria-roledescription="chart"
        aria-label={`${title}. Use the arrow keys to read each ring.`}
        tabIndex={plot.tabIndex}
        onFocus={plot.onFocus}
        onBlur={plot.onBlur}
        onKeyDown={plot.onKeyDown}
        className="relative size-44 shrink-0 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
      >
        <svg aria-hidden viewBox="0 0 100 100" className="-rotate-90">
          {bars.map((bar, i) => {
            const radius = 50 - width / 2 - i * (width + 1.8)
            const round = Math.PI * 2 * radius
            return (
              <g
                key={bar.label}
                fill="none"
                strokeWidth={width}
                onPointerEnter={() => setAt(i)}
                onPointerDown={() => setAt(i)}
                className={cn("transition-opacity duration-200", at !== null && at !== i && "opacity-30")}
              >
                <circle cx={50} cy={50} r={radius} stroke={color(i)} strokeOpacity={0.16} />
                {bar.value > 0 && (
                  <circle
                    cx={50}
                    cy={50}
                    r={radius}
                    stroke={color(i)}
                    strokeLinecap="round"
                    strokeDasharray={`${Math.max(0.01, Math.min(1, share(bar)) * round)} ${round * 2}`}
                    style={{ transitionDelay: `${i * 90}ms` }}
                    className="transition-[stroke-dasharray] duration-900 ease-[cubic-bezier(0.2,0.9,0.3,1)] motion-reduce:transition-none motion-safe:starting:[stroke-dasharray:0.01_400]"
                  />
                )}
              </g>
            )
          })}
        </svg>
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-xl font-semibold tracking-[-0.035em] tabular-nums">
          {Math.round(shown * 100)}%
        </span>
      </div>
      <figcaption className="min-w-44 max-w-64 flex-1">
        <ul aria-label={title}>
          {bars.map((bar, i) => (
            <li
              key={bar.label}
              onPointerEnter={() => setAt(i)}
              className={cn("flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors", at === i && "bg-muted")}
            >
              <span aria-hidden className="h-8 w-1 shrink-0 rounded-full" style={{ background: color(i) }} />
              <span className="min-w-0">
                <span className="block truncate text-muted-foreground">{bar.label}</span>
                <span className="block text-sm font-semibold tabular-nums">
                  {format(bar.value)} <span className="text-xs font-normal text-muted-foreground">of {format(bar.max)}</span>
                </span>
              </span>
            </li>
          ))}
        </ul>
      </figcaption>
      <span aria-live="polite" className="sr-only">
        {at !== null && `${bars[at].label}: ${format(bars[at].value)} of ${format(bars[at].max)}`}
      </span>
    </figure>
  )
}
