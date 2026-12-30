"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type PlanOption = { value: string; label: string; detail: string; amount: number }

export type PlanOptionsProps = {
  label: string
  options: PlanOption[]
  value: string
  onValueChange: (value: string) => void
  format?: (amount: number) => string
  className?: string
}

export function PlanOptions({ label, options, value, onValueChange, format = String, className }: PlanOptionsProps) {
  const name = React.useId()
  const most = Math.max(1, ...options.map((option) => option.amount))
  return (
    <div role="radiogroup" aria-label={label} className={cn("w-full space-y-1 text-[13px]", className)}>
      {options.map((option) => (
        <label
          key={option.value}
          className="flex cursor-pointer gap-3 rounded-xl p-3 inset-ring inset-ring-transparent transition-[background-color,box-shadow] duration-200 hover:bg-foreground/4 has-checked:bg-brand-500/7 has-checked:inset-ring-brand-600/25 has-focus-visible:outline-2 has-focus-visible:outline-offset-1 has-focus-visible:outline-ring dark:has-checked:bg-brand-500/12 dark:has-checked:inset-ring-brand-400/30"
        >
          <input type="radio" name={name} checked={option.value === value} onChange={() => onValueChange(option.value)} className="peer sr-only" />
          <span
            aria-hidden
            className="mt-0.5 size-4 shrink-0 rounded-full bg-background ring-1 ring-foreground/25 transition-[box-shadow] ring-inset peer-checked:ring-[5px] peer-checked:ring-brand-600 dark:peer-checked:ring-brand-500"
          />
          <span className="min-w-0 flex-1">
            <span className="flex justify-between gap-3 font-medium">
              <span>{option.label}</span>
              <span className="tabular-nums">{format(option.amount)}</span>
            </span>
            <span className="block text-xs text-muted-foreground">{option.detail}</span>
            <span aria-hidden className="mt-2.5 block h-1.5 overflow-hidden rounded-full bg-foreground/8">
              <span
                className={cn(
                  "block h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none",
                  option.value === value ? "bg-brand-600 dark:bg-brand-500" : "bg-foreground/30"
                )}
                style={{ width: `${(option.amount / most) * 100}%` }}
              />
            </span>
          </span>
        </label>
      ))}
    </div>
  )
}
