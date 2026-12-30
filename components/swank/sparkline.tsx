import * as React from "react"

import { cn } from "@/lib/utils"

export type SparklineProps = Omit<React.ComponentProps<"svg">, "values"> & {
  values: number[]
  label?: string
  /** Fades the color in under the line. */
  area?: boolean
}

/** A trend line that ends in a dot. It takes its color from the text color. */
export function Sparkline({ values, label, area = true, className, ...props }: SparklineProps) {
  const id = React.useId()
  const width = 64
  const height = 24
  const pad = 4
  const min = Math.min(...values)
  const range = Math.max(...values) - min || 1
  const step = (width - pad) / Math.max(values.length - 1, 1)
  const points = values.map((value, i) => [i * step, height - pad - ((value - min) / range) * (height - pad * 2)] as const)
  const line = points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")
  const [endX, endY] = points.at(-1) ?? [0, 0]
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("h-6 w-16 text-blue-600 dark:text-blue-400", className)}
      {...props}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {area && <path d={`${line} L${endX} ${height} L0 ${height} Z`} fill={`url(#${id})`} />}
      <path d={line} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      {/* A zero-length line keeps the dot round while the drawing stretches. */}
      {values.length > 0 && <path d={`M${endX} ${endY}h0.001`} stroke="currentColor" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />}
    </svg>
  )
}
