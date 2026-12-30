"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { fieldClass, FormField } from "@/components/swank/form-field"
import { clampDate, daysBetween, MonthGrid } from "@/components/swank/month-grid"
import { aim, floating, openWithArrows } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type DatePickerProps = {
  label: string
  value?: Date
  onValueChange: (value: Date | undefined) => void
  min?: Date
  max?: Date
  disabled?: (date: Date) => boolean
  /** The month to show while no day is chosen. Today's month if left out. */
  defaultMonth?: Date
  /** "years" opens on the years while no day is chosen. Use it for a birth date. */
  openTo?: "days" | "years"
  placeholder?: string
  hint?: string
  error?: string
  required?: boolean
  className?: string
}

export function DatePicker({ label, value, onValueChange, min, max, disabled, defaultMonth, openTo = "days", placeholder = "Pick a day", hint, error, required, className }: DatePickerProps) {
  const id = React.useId()
  const panel = React.useRef<HTMLDivElement>(null)
  const start = () => value ?? clampDate(defaultMonth ?? new Date(), min, max)
  const [month, setMonth] = React.useState(start)
  // A new number puts the calendar back on its first view.
  const [round, setRound] = React.useState(0)
  const [open, setOpen] = React.useState(false)
  const today = new Date()
  const pick = (date?: Date) => {
    onValueChange(date)
    if (date) setMonth(date)
    panel.current?.hidePopover()
  }
  return (
    <FormField label={label} hint={hint} error={error} required={required} className={className}>
      {(control) => (
        <>
          <button
            type="button"
            id={control.id}
            aria-describedby={control["aria-describedby"]}
            aria-invalid={control["aria-invalid"]}
            aria-haspopup="dialog"
            onKeyDown={openWithArrows}
            popoverTarget={`${id}-panel`}
            className={cn(fieldClass, "cursor-pointer text-left tabular-nums")}
          >
            <CalendarIcon aria-hidden className="size-3.5 text-muted-foreground" />
            <span className={cn("flex-1", !value && "text-muted-foreground")}>
              {value?.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }) ?? placeholder}
            </span>
          </button>
          <div
            ref={panel}
            id={`${id}-panel`}
            popover="auto"
            role="dialog"
            aria-label={label}
            onToggle={(event) => {
              const next = event.newState === "open"
              setOpen(next)
              if (!next) return
              aim(event.currentTarget)
              setMonth(start())
              setRound(round + 1)
            }}
            className={cn(floating(), "p-3")}
          >
            <MonthGrid key={round} autoFocus={open} openTo={value ? "days" : openTo} month={month} onMonthChange={setMonth} selected={value} onSelect={pick} min={min} max={max} disabled={disabled} />
            <div className="-mx-3 mt-1 -mb-3 flex justify-between border-t border-foreground/8 p-2">
              <SwankButton variant="ghost" size="sm" disabled={!value} onClick={() => pick(undefined)}>
                Clear
              </SwankButton>
              <SwankButton
                variant="ghost"
                size="sm"
                disabled={Boolean((min && daysBetween(min, today) < 0) || (max && daysBetween(today, max) < 0))}
                onClick={() => {
                  setMonth(today)
                  setRound(round + 1)
                }}
              >
                Today
              </SwankButton>
            </div>
          </div>
        </>
      )}
    </FormField>
  )
}
