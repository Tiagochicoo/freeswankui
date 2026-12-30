"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/** Shared look for text inputs, so every control lines up. */
export const fieldClass =
  "flex min-h-9 w-full items-center gap-2 rounded-lg bg-background px-3 text-[13px] shadow-xs ring-1 ring-border outline-none transition-shadow focus-within:ring-2 focus-within:ring-ring has-aria-invalid:ring-red-500 has-disabled:opacity-50 dark:bg-input/30"

export type ControlProps = { id: string; "aria-describedby"?: string; "aria-invalid"?: true; required?: boolean }

export type FormFieldProps = {
  label: string
  hint?: string
  /** Replaces the hint while it is set. */
  error?: string
  required?: boolean
  optional?: boolean
  count?: { value: number; max: number }
  /** Spread the props you get onto the control. */
  children: (props: ControlProps) => React.ReactNode
  className?: string
}

export function FormField({ label, hint, error, required, optional, count, children, className }: FormFieldProps) {
  const id = React.useId()
  const note = error ?? hint
  return (
    <div className={cn("w-full space-y-1.5 text-[13px]", className)}>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="font-medium">
          {label}
          {required && (
            <span aria-hidden className="ml-0.5 text-red-600 dark:text-red-400">
              *
            </span>
          )}
        </label>
        {optional && <span className="text-xs text-muted-foreground">Optional</span>}
      </div>
      {children({ id, "aria-describedby": note ? `${id}-note` : undefined, "aria-invalid": error ? true : undefined, required })}
      {(note || count) && (
        <div className="flex justify-between gap-3 text-xs">
          <p id={`${id}-note`} role={error ? "alert" : undefined} className={error ? "text-red-700 dark:text-red-400" : "text-muted-foreground"}>
            {note}
          </p>
          {count && (
            <span className={cn("tabular-nums", count.value > count.max ? "text-red-700 dark:text-red-400" : "text-muted-foreground")}>
              {count.value}/{count.max}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
