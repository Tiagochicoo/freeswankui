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
  disabled?: boolean
  className?: string
}

/** Reads a number or a small sum, such as "120", "240/2" or "80 + 16". */
export function readSum(text: string) {
  const parts = text.replace(/,/g, ".").replace(/[^\d.+\-*/x×]/gi, "").match(/^(-?\d*\.?\d+)(?:([+\-*/x×])(-?\d*\.?\d+))?$/i)
  if (!parts) return undefined
  const [a, b] = [Number(parts[1]), Number(parts[3])]
  const sum = !parts[2] ? a : parts[2] === "+" ? a + b : parts[2] === "-" ? a - b : parts[2] === "/" ? a / b : a * b
  return Number.isFinite(sum) ? sum : undefined
}

/** Drag the mark to change the value. Hold Shift for bigger steps, or Alt for finer ones. */
export function ScrubField({ label, mark, value, onValueChange, min = -Infinity, max = Infinity, step = 1, unit, disabled, className }: ScrubFieldProps) {
  const [draft, setDraft] = React.useState<string>()
  const [held, setHeld] = React.useState(false)
  const from = React.useRef<{ x: number; sum: number; moved: boolean } | null>(null)
  const input = React.useRef<HTMLInputElement>(null)
  const cancelled = React.useRef(false)
  const digits = (String(step).split(".")[1] ?? "").length
  const clamp = (next: number) => Math.min(max, Math.max(min, Number(next.toFixed(digits))))
  const set = (next: number) => onValueChange(clamp(next))
  const commit = () => {
    const next = draft === undefined || cancelled.current ? undefined : readSum(draft)
    cancelled.current = false
    if (next !== undefined) set(next)
    setDraft(undefined)
  }
  const stop = () => {
    // A plain press on the mark goes to the number, a drag leaves the keyboard alone.
    if (from.current && !from.current.moved) input.current?.focus()
    from.current = null
    setHeld(false)
  }
  return (
    <div
      className={cn(
        "group flex h-8 min-w-0 items-center rounded-lg bg-muted text-xs ring-1 ring-transparent transition-shadow ring-inset focus-within:ring-2 focus-within:ring-ring hover:not-focus-within:ring-foreground/10 pointer-coarse:h-10",
        held && "ring-2 ring-brand-500 hover:not-focus-within:ring-brand-500",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      <span
        aria-hidden
        onPointerDown={(event) => {
          if (disabled || event.button !== 0) return
          event.preventDefault()
          event.currentTarget.setPointerCapture(event.pointerId)
          from.current = { x: event.clientX, sum: value, moved: false }
        }}
        onPointerMove={(event) => {
          const start = from.current
          if (!start) return
          const dx = event.clientX - start.x
          if (!start.moved && Math.abs(dx) < 3) return
          if (!start.moved) setHeld(true)
          start.moved = true
          start.x = event.clientX
          start.sum = Math.min(max, Math.max(min, start.sum + (dx / 2) * step * (event.shiftKey ? 10 : event.altKey ? 0.1 : 1)))
          set(Math.round(start.sum / step) * step)
        }}
        onPointerUp={stop}
        onPointerCancel={() => {
          from.current = null
          setHeld(false)
        }}
        className={cn(
          "flex h-full w-8 shrink-0 cursor-ew-resize touch-none items-center justify-center font-medium text-muted-foreground transition-colors select-none hover:text-foreground pointer-coarse:w-10 [&_svg]:size-3.5",
          held && "text-brand-600 hover:text-brand-600 dark:text-brand-400 dark:hover:text-brand-400"
        )}
      >
        {mark}
      </span>
      <input
        ref={input}
        role="spinbutton"
        inputMode="decimal"
        aria-label={label}
        aria-valuenow={value}
        aria-valuetext={unit ? `${value}${unit}` : undefined}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        disabled={disabled}
        value={draft ?? `${value}${unit ?? ""}`.replace(/^-/, "−")}
        onFocus={(event) => {
          setDraft(String(value))
          const field = event.target
          requestAnimationFrame(() => field.select())
        }}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          event.stopPropagation()
          const way = { ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[event.key]
          const next = way ? clamp(value + way * step * (event.shiftKey ? 10 : 1)) : event.key === "Enter" ? clamp(readSum(draft ?? "") ?? value) : undefined
          if (event.key === "Escape") {
            cancelled.current = true
            event.currentTarget.blur()
          }
          if (next === undefined) return
          event.preventDefault()
          onValueChange(next)
          setDraft(String(next))
          const field = event.currentTarget
          requestAnimationFrame(() => field.select())
        }}
        className="h-full w-0 min-w-0 flex-1 bg-transparent pr-2 font-medium tabular-nums outline-none"
      />
    </div>
  )
}
