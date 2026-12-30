"use client"

import * as React from "react"


import { cn } from "@/lib/utils"

export const seriesColors = [
  "var(--color-blue-500)",
  "var(--color-violet-500)",
  "var(--color-amber-500)",
  "var(--color-teal-500)",
  "var(--color-rose-500)",
]

export type Series = { label: string; values: number[]; /** Any CSS color. */ color?: string; dashed?: boolean }

export type LineChartProps = {
  title: string
  /** One label per point. */
  labels: string[]
  series: Series[]
  /** Fills the space under solid lines. */
  area?: boolean
  curve?: "smooth" | "straight" | "step"
  format?: (value: number) => string
  /** Hides the scale and grid. */
  bare?: boolean
  legend?: boolean
  className?: string
}

export function niceCeil(value: number) {
  const power = 10 ** Math.floor(Math.log10(value || 1))
  return ([1, 1.5, 2, 3, 4, 5, 6, 8, 10].find((n) => n * power >= value) ?? 10) * power
}

/** An SVG path through points in a 0 to 100 box. */
export function linePath(points: [number, number][], curve: LineChartProps["curve"] = "smooth") {
  return points
    .map(([x, y], i) => {
      if (i === 0) return `M${x} ${y}`
      const [px, py] = points[i - 1]
      if (curve === "step") return `H${x} V${y}`
      if (curve === "straight") return `L${x} ${y}`
      const middle = (px + x) / 2
      return `C${middle} ${py} ${middle} ${y} ${x} ${y}`
    })
    .join(" ")
}

/** Point at the chart, or focus it and use the arrow keys, to read each value. */
export function LineChart({
  title,
  labels,
  series,
  area = true,
  curve = "smooth",
  format = (value) => value.toLocaleString("en-US"),
  bare,
  legend,
  className,
}: LineChartProps) {
  const id = React.useId()
  const [at, setAt] = React.useState<number | null>(null)
  const all = series.flatMap((s) => s.values)
  const floor = Math.min(0, ...all)
  const max = niceCeil(Math.max(...all))
  const last = labels.length - 1
  const x = (i: number) => (i / Math.max(1, last)) * 100
  const y = (value: number) => 100 - ((value - floor) / (max - floor)) * 100
  const color = (i: number) => series[i].color ?? seriesColors[i % seriesColors.length]
  const stride = Math.ceil(labels.length / 6)
  const shown = labels.map((_, i) => i).filter((i) => i % stride === 0)
  return (
    <figure className={cn("w-full text-[11px] text-muted-foreground", className)}>
      {legend && (
        <figcaption className="mb-3 flex flex-wrap gap-4 text-xs">
          {series.map((s, i) => (
            <span key={s.label} className="flex items-center gap-1.5">
              <span aria-hidden className={cn("h-0 w-3 border-t-2", s.dashed && "border-dashed")} style={{ borderColor: color(i) }} />
              {s.label}
            </span>
          ))}
        </figcaption>
      )}
      <div className={cn("flex h-52 gap-3", bare && "h-24")}>
        {!bare && (
          <div
            aria-hidden
            className="flex flex-col justify-between py-0 pb-6 text-right tabular-nums [&>span]:-translate-y-1/2 [&>span]:leading-none"
          >
            {[1, 0.75, 0.5, 0.25, 0].map((n) => (
              <span key={n} className="h-0">
                {format(floor + (max - floor) * n)}
              </span>
            ))}
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col">
          <div
            role="img"
            tabIndex={0}
            aria-label={`${title}. ${at === null ? "Use the arrow keys to read each point." : `${labels[at]}: ${series.map((s) => `${s.label} ${format(s.values[at])}`).join(", ")}`}`}
            onPointerMove={(event) => {
              const box = event.currentTarget.getBoundingClientRect()
              setAt(Math.max(0, Math.min(last, Math.round(((event.clientX - box.left) / box.width) * last))))
            }}
            onPointerLeave={() => setAt(null)}
            onBlur={() => setAt(null)}
            onKeyDown={(event) => {
              const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
              if (!step) return
              event.preventDefault()
              setAt(Math.max(0, Math.min(last, (at ?? last - step) + step)))
            }}
            className="relative min-h-0 flex-1 rounded outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {!bare &&
              [0, 25, 50, 75, 100].map((n) => (
                <span
                  key={n}
                  aria-hidden
                  className={cn("absolute inset-x-0 border-t border-border/70", n < 100 && "border-dashed")}
                  style={{ top: `${n}%` }}
                />
              ))}
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
              {series.map((s, i) => {
                const line = linePath(
                  s.values.map((value, n) => [x(n), y(value)]),
                  curve
                )
                return (
                  <g key={s.label}>
                    {area && !s.dashed && (
                      <>
                        <linearGradient id={`${id}${i}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={color(i)} stopOpacity="0.2" />
                          <stop offset="100%" stopColor={color(i)} stopOpacity="0" />
                        </linearGradient>
                        <path d={`${line} L${x(s.values.length - 1)} 100 L0 100 Z`} fill={`url(#${id}${i})`} />
                      </>
                    )}
                    <path
                      d={line}
                      fill="none"
                      stroke={color(i)}
                      strokeWidth="1.75"
                      strokeDasharray={s.dashed ? "4 4" : undefined}
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </g>
                )
              })}
            </svg>
            {at !== null && (
              <>
                <span aria-hidden className="absolute inset-y-0 w-px bg-foreground/25" style={{ left: `${x(at)}%` }} />
                {series.map(
                  (s, i) =>
                    s.values[at] !== undefined && (
                      <span
                        key={s.label}
                        aria-hidden
                        className="absolute size-2.5 -translate-1/2 rounded-full ring-2 ring-background"
                        style={{ left: `${x(at)}%`, top: `${y(s.values[at])}%`, background: color(i) }}
                      />
                    )
                )}
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute top-0 z-10 w-max rounded-lg bg-popover px-2.5 py-2 text-xs text-popover-foreground shadow-lg ring-1 ring-border",
                    at > last / 2 ? "-translate-x-[calc(100%+10px)]" : "translate-x-2.5"
                  )}
                  style={{ left: `${x(at)}%` }}
                >
                  <div className="mb-1 font-medium">{labels[at]}</div>
                  {series.map(
                    (s, i) =>
                      s.values[at] !== undefined && (
                        <div key={s.label} className="flex items-center gap-2 leading-5">
                          <span className="size-1.5 rounded-full" style={{ background: color(i) }} />
                          <span className="text-muted-foreground">{s.label}</span>
                          <span className="ml-auto pl-3 font-medium tabular-nums">{format(s.values[at])}</span>
                        </div>
                      )
                  )}
                </div>
              </>
            )}
          </div>
          {!bare && (
            <div aria-hidden className="relative h-6">
              {shown.map((i) => (
                <span
                  key={i}
                  className={cn("absolute top-2 whitespace-nowrap", i === 0 ? "" : i === last ? "-translate-x-full" : "-translate-x-1/2")}
                  style={{ left: `${x(i)}%` }}
                >
                  {labels[i]}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </figure>
  )
}
