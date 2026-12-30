"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { fieldClass, FormField } from "@/components/swank/form-field"
import { MonthGrid } from "@/components/swank/month-grid"
import { floating } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type DatePickerProps = {
  label: string
  value?: Date
  onValueChange: (value: Date | undefined) => void
  min?: Date
  max?: Date
  disabled?: (date: Date) => boolean
  hint?: string
  error?: string
  className?: string
}

export function DatePicker({ label, value, onValueChange, min, max, disabled, hint, error, className }: DatePickerProps) {
  const id = React.useId()
  const panel = React.useRef<HTMLDivElement>(null)
  const [month, setMonth] = React.useState(() => value ?? new Date())
  const pick = (date?: Date) => {
    onValueChange(date)
    if (date) setMonth(date)
    panel.current?.hidePopover()
  }
  return (
    <FormField label={label} hint={hint} error={error} className={className}>
      {(control) => (
        <>
          <button
            type="button"
            id={control.id}
            aria-describedby={control["aria-describedby"]}
            aria-haspopup="dialog"
            popoverTarget={`${id}-panel`}
            className={cn(fieldClass, "cursor-pointer text-left focus-visible:ring-2 focus-visible:ring-ring")}
          >
            <CalendarIcon aria-hidden className="size-3.5 text-muted-foreground" />
            <span className={cn("flex-1", !value && "text-muted-foreground")}>
              {value?.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }) ?? "Pick a day"}
            </span>
          </button>
          <div ref={panel} id={`${id}-panel`} popover="auto" role="dialog" aria-label={label} className={cn(floating(), "p-3")}>
            <MonthGrid month={month} onMonthChange={setMonth} selected={value} onSelect={pick} min={min} max={max} disabled={disabled} />
            <div className="mt-2 flex justify-between border-t border-border/70 pt-2">
              <SwankButton variant="ghost" size="sm" onClick={() => pick(undefined)}>
                Clear
              </SwankButton>
              <SwankButton variant="ghost" size="sm" onClick={() => setMonth(new Date())}>
                Today
              </SwankButton>
            </div>
          </div>
        </>
      )}
    </FormField>
  )
}
