"use client"

import * as React from "react"
import { Star, ThumbsDown, ThumbsUp } from "lucide-react"

import { cn } from "@/lib/utils"

export type RatingProps = {
  label: string
  value: number
  /** Leave out for a read-only rating, which can show halves. */
  onValueChange?: (value: number) => void
  max?: number
  className?: string
}

function Stars({ fill }: { fill: number }) {
  return (
    <span aria-hidden className="relative block size-5">
      <Star className="absolute size-5 fill-foreground/10 stroke-none" />
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
        <Star className="size-5 fill-amber-400 stroke-none" />
      </span>
    </span>
  )
}

export function Rating({ label, value, onValueChange, max = 5, className }: RatingProps) {
  const name = React.useId()
  const [hover, setHover] = React.useState<number>()
  const shown = hover ?? value
  const stars = Array.from({ length: max }, (_, i) => i + 1)
  if (!onValueChange)
    return (
      <span role="img" aria-label={`${label}: ${value} out of ${max}`} className={cn("inline-flex", className)}>
        {stars.map((n) => (
          <Stars key={n} fill={Math.min(1, Math.max(0, value - n + 1))} />
        ))}
      </span>
    )
  return (
    <div role="radiogroup" aria-label={label} onPointerLeave={() => setHover(undefined)} className={cn("inline-flex", className)}>
      {stars.map((n) => (
        <label
          key={n}
          onPointerEnter={() => setHover(n)}
          className="cursor-pointer rounded px-px transition-transform active:scale-90 has-focus-visible:ring-2 has-focus-visible:ring-ring"
        >
          <input
            type="radio"
            name={name}
            aria-label={`${n} out of ${max}`}
            checked={value === n}
            onChange={() => onValueChange(n)}
            onClick={() => value === n && onValueChange(0)}
            className="sr-only"
          />
          <Stars fill={n <= shown ? 1 : 0} />
        </label>
      ))}
    </div>
  )
}

export function ThumbRating({
  value,
  onValueChange,
  className,
}: {
  value?: "up" | "down"
  onValueChange: (value?: "up" | "down") => void
  className?: string
}) {
  return (
    <div className={cn("inline-flex gap-0.5", className)}>
      {(["up", "down"] as const).map((side) => {
        const Icon = side === "up" ? ThumbsUp : ThumbsDown
        return (
          <button
            key={side}
            type="button"
            aria-label={side === "up" ? "Good answer" : "Bad answer"}
            aria-pressed={value === side}
            onClick={() => onValueChange(value === side ? undefined : side)}
            className="flex size-7 items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:text-foreground"
          >
            <Icon aria-hidden className={cn("size-3.5", value === side && "fill-current")} />
          </button>
        )
      })}
    </div>
  )
}
