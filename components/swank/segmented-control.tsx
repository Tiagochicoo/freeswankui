"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type SegmentedControlProps<T extends string> = {
  label: string
  options: readonly (T | { value: T; label: React.ReactNode })[]
  value: T
  onValueChange: (value: T) => void
  className?: string
}

/** A radio group drawn as one track. Arrow keys move the choice. */
export function SegmentedControl<T extends string>({ label, options, value, onValueChange, className }: SegmentedControlProps<T>) {
  const name = React.useId()
  return (
    <div role="radiogroup" aria-label={label} className={cn("inline-flex h-8 items-center gap-0.5 rounded-[9px] bg-muted p-0.5", className)}>
      {options.map((option) => {
        const item = typeof option === "string" ? { value: option, label: option } : option
        return (
          <label
            key={item.value}
            className="flex h-7 cursor-pointer items-center gap-1.5 rounded-[7px] px-2.5 text-xs font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground has-checked:bg-background has-checked:text-foreground has-checked:shadow-xs has-checked:ring-1 has-checked:ring-border/70 has-focus-visible:ring-2 has-focus-visible:ring-ring dark:has-checked:bg-input"
          >
            <input
              type="radio"
              name={name}
              value={item.value}
              checked={item.value === value}
              onChange={() => onValueChange(item.value)}
              className="sr-only"
            />
            {item.label}
          </label>
        )
      })}
    </div>
  )
}
