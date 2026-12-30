"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { fieldClass, FormField } from "@/components/swank/form-field"
import { cn } from "@/lib/utils"

export type NumberInputProps = {
  label: string
  value: number
  onValueChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  unit?: string
  hint?: string
  error?: string
  disabled?: boolean
  className?: string
}

/** Arrow keys move by one step, Page Up and Page Down by ten. */
export function NumberInput({ label, value, onValueChange, min = -Infinity, max = Infinity, step = 1, unit, hint, error, disabled, className }: NumberInputProps) {
  const [draft, setDraft] = React.useState<string>()
  const latest = React.useRef(value)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => {
    latest.current = value
  }, [value])
  React.useEffect(() => () => clearTimeout(timer.current), [])

  const change = (next: number) => {
    const digits = (String(step).split(".")[1] ?? "").length
    latest.current = Math.min(max, Math.max(min, Number(next.toFixed(digits))))
    onValueChange(latest.current)
  }
  const commit = () => {
    const parsed = Number(draft?.replace(/[^\d.-]/g, ""))
    if (draft && Number.isFinite(parsed)) change(parsed)
    setDraft(undefined)
  }
  const hold = (direction: number, wait = 400) => {
    change(latest.current + direction * step)
    clearTimeout(timer.current)
    if (latest.current > min && latest.current < max) timer.current = setTimeout(() => hold(direction, 60), wait)
  }
  const stepper = (direction: 1 | -1) => (
    <SwankButton
      variant="ghost"
      size="icon-sm"
      aria-label={direction > 0 ? `Increase ${label}` : `Decrease ${label}`}
      disabled={disabled || (direction > 0 ? value >= max : value <= min)}
      onPointerDown={(event) => event.button === 0 && hold(direction)}
      onPointerUp={() => clearTimeout(timer.current)}
      onPointerLeave={() => clearTimeout(timer.current)}
      onPointerCancel={() => clearTimeout(timer.current)}
      onClick={(event) => event.detail === 0 && change(value + direction * step)}
    >
      {direction > 0 ? <Plus /> : <Minus />}
    </SwankButton>
  )
  return (
    <FormField label={label} hint={hint} error={error} className={className}>
      {(control) => (
        <div className={cn(fieldClass, "px-1")}>
          {stepper(-1)}
          <span
            className="flex min-w-0 flex-1 cursor-text items-baseline justify-center gap-1 tabular-nums"
            onClick={(event) => event.currentTarget.querySelector("input")?.focus()}
          >
          <input
            {...control}
            role="spinbutton"
            autoComplete="off"
            disabled={disabled}
            aria-valuetext={unit ? `${value.toLocaleString("en-US")} ${unit}` : undefined}
            inputMode="decimal"
            aria-valuenow={value}
            aria-valuemin={Number.isFinite(min) ? min : undefined}
            aria-valuemax={Number.isFinite(max) ? max : undefined}
            value={draft ?? value.toLocaleString("en-US")}
            onFocus={(event) => event.target.select()}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={commit}
            onKeyDown={(event) => {
              const moves: Record<string, number> = { ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 }
              if (event.key === "Enter") commit()
              if (!(event.key in moves)) return
              event.preventDefault()
              setDraft(undefined)
              change(value + moves[event.key] * step)
            }}
            className="field-sizing-content h-9 max-w-full min-w-4 bg-transparent text-center font-medium outline-none"
          />
            {unit && <span className="text-muted-foreground">{unit}</span>}
          </span>
          {stepper(1)}
        </div>
      )}
    </FormField>
  )
}
