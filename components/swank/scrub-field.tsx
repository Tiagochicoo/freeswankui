"use client"

import * as React from "react"


import { cn } from "@/lib/utils"

export type ScrubFieldProps = {
  /** The full name, for screen readers. */
  label: string
  /** A letter or an icon to drag on. */
  mark: React.ReactNode
  value: number
  onValueChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  unit?: string
  className?: string
}

export function ScrubField({ label, mark, value, onValueChange, min = -Infinity, max = Infinity, step = 1, unit, className }: ScrubFieldProps) {
  const [draft, setDraft] = React.useState<string>()
  const from = React.useRef<{ x: number; value: number } | null>(null)
  const digits = (String(step).split(".")[1] ?? "").length
  const set = (next: number) => onValueChange(Math.min(max, Math.max(min, Number(next.toFixed(digits)))))
  const commit = () => {
    const next = Number(draft?.replace(/[^\d.-]/g, ""))
    if (draft && Number.isFinite(next)) set(next)
    setDraft(undefined)
  }
  return (
    <label className={cn("flex h-7.5 min-w-0 items-center rounded-lg bg-muted text-xs ring-ring focus-within:ring-2", className)}>
      <span
        aria-hidden
        onPointerDown={(event) => {
          event.preventDefault()
          event.currentTarget.setPointerCapture(event.pointerId)
          from.current = { x: event.clientX, value }
        }}
        onPointerMove={(event) =>
          from.current && set(from.current.value + Math.round((event.clientX - from.current.x) / 2) * step * (event.shiftKey ? 10 : 1))
        }
        onPointerUp={() => (from.current = null)}
        onPointerCancel={() => (from.current = null)}
        className="flex h-full w-7 shrink-0 cursor-ew-resize touch-none items-center justify-center text-muted-foreground select-none hover:text-foreground [&_svg]:size-3.5"
      >
        {mark}
      </span>
      <input
        role="spinbutton"
        inputMode="decimal"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        value={draft ?? `${value}${unit ?? ""}`}
        onFocus={(event) => event.target.select()}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          event.stopPropagation()
          const way = { ArrowUp: 1, ArrowDown: -1 }[event.key]
          if (event.key === "Enter") commit()
          if (!way) return
          event.preventDefault()
          setDraft(undefined)
          set(value + way * step * (event.shiftKey ? 10 : 1))
        }}
        className="h-full w-0 min-w-0 flex-1 bg-transparent pr-2 tabular-nums outline-none"
      />
    </label>
  )
}
