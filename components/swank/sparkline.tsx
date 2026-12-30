"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type SparklineProps = Omit<React.ComponentProps<"svg">, "values"> & {
  values: number[]
  label?: string
  /** Fades the color in under the line. */
  area?: boolean
  /** Draws a dashed line at this value, such as a goal or an average. */
  baseline?: number
  /** Marks this point instead of the last one. */
  active?: number | null
  /** Called with the point under the pointer, and with null when it leaves. Show that value next to the line. */
  onActiveChange?: (index: number | null) => void
}

/** A trend line that ends in a dot. It takes its color from the text color. */
export function Sparkline({ values, label, area = true, baseline, active, onActiveChange, className, ...props }: SparklineProps) {
  const id = React.useId()
  const width = 64
  const height = 24
  const pad = 4
  const all = baseline === undefined ? values : [...values, baseline]
  const min = Math.min(...all)
  const range = Math.max(...all) - min
  const step = (width - pad * 1.5) / Math.max(values.length - 1, 1)
  // A flat line sits in the middle.
  const y = (value: number) => (range ? height - pad - ((value - min) / range) * (height - pad * 2) : height / 2)
  const points = values.map((value, i) => [pad / 2 + (values.length > 1 ? i * step : width / 2), y(value)] as const)
  const line = points.map(([x, at], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${at.toFixed(1)}`).join(" ")
  const mark = points[active ?? points.length - 1] ?? points.at(-1)
  const read = (event: React.PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const at = Math.round((((event.clientX - box.left) / box.width) * width - pad / 2) / step)
    onActiveChange?.(Math.max(0, Math.min(values.length - 1, at)))
  }
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      onPointerMove={onActiveChange && values.length ? read : undefined}
      onPointerLeave={onActiveChange && (() => onActiveChange(null))}
      className={cn("h-6 w-16 text-brand-600 dark:text-brand-400", className)}
      {...props}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Catches the pointer over the empty parts. */}
      {onActiveChange && <rect width={width} height={height} fill="transparent" />}
      {baseline !== undefined && (
        <path
          d={`M0 ${y(baseline)}H${width}`}
          className="stroke-foreground/25"
          strokeWidth="1"
          strokeDasharray="2 3"
          vectorEffect="non-scaling-stroke"
        />
      )}
      {area && points.length > 1 && <path d={`${line} L${points.at(-1)![0]} ${height} L${points[0][0]} ${height} Z`} fill={`url(#${id})`} />}
      {points.length > 1 && (
        <path
          d={line}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      )}
      {!points.length && (
        <path
          d={`M${pad} ${height / 2}H${width - pad}`}
          className="stroke-foreground/20"
          strokeWidth="1.5"
          strokeDasharray="1 4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      )}
      {/* Zero-length lines keep the dot round while the drawing stretches. */}
      {mark && (
        <>
          <path d={`M${mark[0]} ${mark[1]}h0.001`} stroke="var(--card)" strokeWidth="8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <path d={`M${mark[0]} ${mark[1]}h0.001`} stroke="currentColor" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </>
      )}
    </svg>
  )
}
