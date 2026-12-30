import * as React from "react"

import { cn } from "@/lib/utils"

export type SparklineProps = Omit<React.ComponentProps<"svg">, "values"> & {
  values: number[]
  label?: string
}

export function Sparkline({ values, label, className, ...props }: SparklineProps) {
  const id = React.useId()
  const width = 64
  const height = 24
  const min = Math.min(...values)
  const range = Math.max(...values) - min || 1
  const step = width / Math.max(values.length - 1, 1)
  const points = values.map((value, i) => [i * step, height - 3 - ((value - min) / range) * (height - 6)] as const)
  const line = points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")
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
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${width} ${height} L0 ${height} Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
