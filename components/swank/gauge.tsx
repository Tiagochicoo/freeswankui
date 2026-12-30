import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type GaugeBand = { /** Where this band ends. */ to: number; label: string; tone: Tone }

export type GaugeProps = React.ComponentProps<"div"> & {
  label: string
  /** Leave it null while there is no score yet. */
  value: number | null
  min?: number
  max?: number
  /** A quiet line under the number. */
  caption?: string
  /** Ranges from low to high. The gauge takes the color of the one it is in and shows its name. */
  bands?: GaugeBand[]
  /** Marks a goal on the outside. */
  target?: number
  format?: (value: number) => string
}

const ticks = 49

export function Gauge({ label, value, min = 0, max = 100, caption, bands, target, format = String, className, ...props }: GaugeProps) {
  const part = (n: number) => Math.max(0, Math.min(1, (n - min) / (max - min || 1)))
  // Any score above the lowest lights at least one tick.
  const filled = value === null || value <= min ? 0 : Math.max(1, Math.round(part(value) * ticks))
  const band = value === null ? undefined : (bands?.find((b) => value <= b.to) ?? bands?.at(-1))
  const spot = (at: number, r: number) => [100 + Math.cos(Math.PI * (1 + at)) * r, 100 + Math.sin(Math.PI * (1 + at)) * r]
  const line = (at: number, from: number, to: number) => {
    const [[x1, y1], [x2, y2]] = [spot(at, from), spot(at, to)]
    return { x1, y1, x2, y2 }
  }
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuenow={value ?? min}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuetext={
        value === null ? "No score yet" : [format(value), band?.label, target !== undefined && `goal ${format(target)}`].filter(Boolean).join(", ")
      }
      className={cn("relative w-full max-w-64", className)}
      {...props}
    >
      <svg aria-hidden viewBox="0 0 200 116" className="block w-full overflow-visible">
        {Array.from({ length: ticks }, (_, i) => {
          const at = i / (ticks - 1)
          const on = i < filled
          return (
            <line
              key={i}
              // The tick at the score reaches out a little further.
              {...line(at, i === filled - 1 ? 71 : 76, i === filled - 1 ? 97 : 94)}
              strokeWidth={i === filled - 1 ? 3 : 2.5}
              strokeLinecap="round"
              opacity={on ? 0.45 + 0.55 * (i / Math.max(1, filled - 1)) : 1}
              style={{ transitionDelay: `${i * 7}ms` }}
              className={cn(
                "transition-[stroke,opacity] duration-300 motion-safe:starting:stroke-foreground/10 motion-reduce:transition-none",
                on ? (band ? tones[band.tone].stroke : "stroke-brand-600 dark:stroke-brand-500") : "stroke-foreground/10"
              )}
            />
          )
        })}
        {target !== undefined && <circle cx={spot(part(target), 101)[0]} cy={spot(part(target), 101)[1]} r="2.2" className="fill-foreground" />}
        <g className="fill-muted-foreground text-[8px] tabular-nums" textAnchor="middle">
          <text x="15" y="114">
            {format(min)}
          </text>
          <text x="185" y="114">
            {format(max)}
          </text>
        </g>
      </svg>
      <div className="absolute inset-x-[18%] bottom-[2%] text-center">
        <div className="text-4xl leading-none font-semibold tracking-[-0.04em] tabular-nums">{value === null ? "–" : format(value)}</div>
        <div className="mt-1.5 truncate text-xs text-muted-foreground">
          {band && <span className={cn("font-medium", tones[band.tone].text)}>{band.label}</span>}
          {band && caption && " · "}
          {caption ?? (band ? "" : label)}
        </div>
      </div>
    </div>
  )
}
