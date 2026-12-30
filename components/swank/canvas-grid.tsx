"use client"

import * as React from "react"

import { type CanvasView } from "@/components/swank/infinite-canvas"
import { cn } from "@/lib/utils"

export type CanvasGridProps = {
  variant?: "dots" | "lines" | "crosses"
  /** The space between marks at 100%, in pixels. */
  gap?: number
  /** Draws every nth line stronger. */
  major?: number
  view?: CanvasView
  className?: string
}

export function CanvasGrid({ variant = "dots", gap = 20, major = 5, view = { x: 0, y: 0, zoom: 1 }, className }: CanvasGridProps) {
  const id = React.useId()
  let step = gap * view.zoom
  // Far out, the small marks would blur together, so the strong ones take their place.
  while (step < 11) step *= major
  const big = step * major
  const middle = big / 2
  const marks = Array.from({ length: major }, (_, i) => i * step + step / 2)
  return (
    <svg aria-hidden className={cn("pointer-events-none absolute inset-0 size-full text-foreground", className)}>
      <pattern id={id} width={big} height={big} x={view.x - step / 2} y={view.y - step / 2} patternUnits="userSpaceOnUse">
        {variant === "dots" &&
          marks.flatMap((x) =>
            marks.map((y) => <circle key={`${x} ${y}`} cx={x} cy={y} r={Math.min(1.4, 0.7 + view.zoom * 0.3)} fill="currentColor" opacity={0.17} />)
          )}
        {variant === "lines" &&
          marks.map((at, i) => (
            <path key={at} d={`M${at} 0V${big}M0 ${at}H${big}`} stroke="currentColor" opacity={i === 0 ? 0.11 : 0.05} shapeRendering="crispEdges" />
          ))}
        {variant === "crosses" && <path d={`M${middle} ${middle - 4}v8M${middle - 4} ${middle}h8`} stroke="currentColor" opacity={0.28} />}
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
