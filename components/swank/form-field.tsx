"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/** Shared look for text inputs, so every control lines up. */
export const fieldClass =
  cn(
  "flex min-h-9 w-full items-center gap-2 rounded-lg bg-background px-3 text-[13px] shadow-[0_1px_2px_rgb(0_0_0/0.05)] ring-1 ring-border transition-[box-shadow,outline-color,background-color] duration-150 outline-3 outline-transparent dark:bg-input/30",
  "hover:ring-foreground/20 has-[:is(input,textarea):focus]:outline-ring/30 has-[:is(input,textarea):focus]:ring-foreground/45",
  // The button of a select or a date picker wears these classes itself.
  "focus-visible:outline-ring/30 focus-visible:ring-foreground/45 [&:has(+:popover-open)]:ring-foreground/45",
  "has-[[aria-invalid=true]]:ring-red-500 has-[[aria-invalid=true]:focus]:outline-red-500/20 aria-invalid:ring-red-500 aria-invalid:focus-visible:outline-red-500/20",
  "has-[:is(input,textarea):disabled]:bg-muted/60 has-[:is(input,textarea):disabled]:opacity-60 has-[:is(input,textarea):disabled]:shadow-none disabled:bg-muted/60 disabled:opacity-60 disabled:shadow-none",
  // Under 16px iOS zooms into a field when it gets focus.
  "motion-reduce:transition-none pointer-coarse:min-h-10 pointer-coarse:[&_:is(input,textarea)]:text-base"
)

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
        <label htmlFor={id} className="leading-5 font-medium">
          {label}
          {required && (
            <span aria-hidden className="ml-0.5 text-red-700 dark:text-red-400">
              *
            </span>
          )}
        </label>
        {optional && <span className="text-xs text-muted-foreground">Optional</span>}
      </div>
      {children({ id, "aria-describedby": note ? `${id}-note` : undefined, "aria-invalid": error ? true : undefined, required })}
      {(note || count) && (
        <div className="flex justify-between gap-3 text-xs leading-4">
          <p id={`${id}-note`} role={error ? "alert" : undefined} className={cn("text-pretty", error ? "text-red-700 dark:text-red-400" : "text-muted-foreground")}>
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
