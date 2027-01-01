"use client"

import * as React from "react"

import { seriesColors, useReadout } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type RadarSeries = { name: string; /** One for each axis, in the same order. */ values: number[]; color?: string }

export type RadarChartProps = Omit<React.ComponentProps<"figure">, "title"> & {
  title: string
  /** The names around the web. Three or more. */
  axes: string[]
  series: RadarSeries[]
  /** The value at the outer edge. */
  max?: number
  format?: (value: number) => string
}

const reach = 74

export function RadarChart({ title, axes, series, max = 100, format = String, className, ...props }: RadarChartProps) {
  const { at, setAt, plot } = useReadout(axes.length)
  const [only, setOnly] = React.useState<string>()
  const angle = (i: number) => (i / axes.length) * Math.PI * 2
  const spot = (i: number, share: number): [number, number] => [Math.sin(angle(i)) * reach * share, -Math.cos(angle(i)) * reach * share]
  const shape = (shares: number[]) =>
    `M${shares
      .map((share, i) =>
        spot(i, share)
          .map((part) => part.toFixed(2))
          .join(" ")
      )
      .join("L")}Z`
  const color = (i: number) => series[i].color ?? seriesColors[i % seriesColors.length]
  const clamp = (value: number) => Math.min(1, Math.max(0, value / max))
  return (
    <figure className={cn("w-full text-[13px]", className)} onPointerLeave={(event) => event.pointerType === "mouse" && setAt(null)} {...props}>
      <div
        role="group"
        aria-roledescription="chart"
        aria-label={`${title}. Use the arrow keys to read each score.`}
        tabIndex={plot.tabIndex}
        onFocus={plot.onFocus}
        onBlur={plot.onBlur}
        onKeyDown={plot.onKeyDown}
        className="mx-auto max-w-80 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <svg
          aria-hidden
          viewBox="-125 -98 250 196"
          className="w-full touch-pan-y overflow-visible"
          onPointerMove={(event) => {
            const area = event.currentTarget.getBoundingClientRect()
            const [x, y] = [event.clientX - area.left - area.width / 2, event.clientY - area.top - area.height / 2]
            setAt(Math.round(((Math.atan2(x, -y) + Math.PI * 2) % (Math.PI * 2)) / angle(1)) % axes.length)
          }}
        >
          {[1, 0.75, 0.5, 0.25].map((share) => (
            <path
              key={share}
              d={shape(axes.map(() => share))}
              className={cn("stroke-foreground/12", share === 1 ? "fill-foreground/[0.025]" : "fill-none")}
              strokeWidth={0.8}
            />
          ))}
          {axes.map((axis, i) => {
            const [x, y] = spot(i, 1)
            return (
              <path
                key={axis}
                d={`M0 0L${x} ${y}`}
                strokeWidth={at === i ? 1.4 : 0.8}
                className={cn("transition-[stroke]", at === i ? "stroke-foreground/50" : "stroke-foreground/12")}
              />
            )
          })}
          <g className="origin-[0_0] transition-[scale,opacity] duration-600 ease-[cubic-bezier(0.2,1.2,0.4,1)] motion-reduce:transition-none motion-safe:starting:scale-30 motion-safe:starting:opacity-0">
            {series.map((one, i) => (
              <g key={one.name} className={cn("transition-opacity duration-200", only && only !== one.name && "opacity-20")}>
                <path
                  d={shape(one.values.map(clamp))}
                  fill={color(i)}
                  fillOpacity={0.16}
                  stroke={color(i)}
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                  className="transition-[d] duration-400 motion-reduce:transition-none"
                />
                {one.values.map((value, k) => {
                  const [x, y] = spot(k, clamp(value))
                  return (
                    <circle
                      key={k}
                      cx={x}
                      cy={y}
                      r={at === k ? 3.6 : 2}
                      fill={color(i)}
                      strokeWidth={at === k ? 1.5 : 0}
                      className="stroke-card transition-[r]"
                    />
                  )
                })}
              </g>
            ))}
          </g>
          {axes.map((axis, i) => {
            const [x, y] = spot(i, 1.13)
            return (
              <text
                key={axis}
                x={x}
                y={y}
                dominantBaseline="central"
                textAnchor={Math.abs(x) < 6 ? "middle" : x > 0 ? "start" : "end"}
                className={cn("text-[9.5px] transition-[fill]", at === i ? "fill-foreground font-semibold" : "fill-muted-foreground")}
              >
                {axis}
              </text>
            )
          })}
        </svg>
      </div>
      <figcaption className="mt-3 flex flex-wrap justify-center gap-x-1 gap-y-1">
        {series.map((one, i) => (
          <button
            key={one.name}
            type="button"
            aria-pressed={only === one.name}
            onClick={() => setOnly(only === one.name ? undefined : one.name)}
            className={cn(
              "flex h-8 cursor-pointer items-center gap-2 rounded-lg px-2.5 transition-[background-color,opacity] outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
              only && only !== one.name && "opacity-50"
            )}
          >
            <span aria-hidden className="size-2 rounded-[3px]" style={{ background: color(i) }} />
            {one.name}
            <span className="min-w-6 text-left font-semibold tabular-nums">
              {format(at === null ? Math.round(one.values.reduce((a, b) => a + b, 0) / one.values.length) : one.values[at])}
            </span>
          </button>
        ))}
        <span aria-hidden className="flex w-full justify-center text-xs text-muted-foreground">
          {at === null ? "Average score" : axes[at]}
        </span>
      </figcaption>
      <span aria-live="polite" className="sr-only">
        {at !== null && `${axes[at]}: ${series.map((one) => `${one.name} ${format(one.values[at])}`).join(", ")}`}
      </span>
    </figure>
  )
}
