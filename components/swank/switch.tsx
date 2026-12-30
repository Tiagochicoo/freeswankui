"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type SwitchProps = Omit<React.ComponentProps<"input">, "type" | "checked" | "onChange"> & {
  /** Leave the label out only when `aria-label` is set. */
  label?: React.ReactNode
  description?: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  /** Puts the switch at the end of a full-width row. */
  row?: boolean
}

export function Switch({ label, description, checked, onCheckedChange, row, className, ...props }: SwitchProps) {
  return (
    <label
      className={cn(
        "group flex cursor-pointer items-start gap-3 text-[13px] leading-5 has-disabled:cursor-default has-disabled:opacity-50",
        row && "w-full flex-row-reverse justify-between",
        className
      )}
    >
      <span className="relative inline-flex h-5 w-8.5 shrink-0">
        <input
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={(event) => onCheckedChange(event.target.checked)}
          className="peer h-5 w-8.5 cursor-[inherit] appearance-none rounded-full bg-foreground/20 outline-none transition-colors checked:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:checked:bg-blue-500"
          {...props}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-200 group-active:w-5 peer-checked:left-[calc(100%-2px)] peer-checked:-translate-x-full motion-reduce:transition-none"
        />
      </span>
      {label && (
        <span className="min-w-0">
          <span className="block font-medium">{label}</span>
          {description && <span className="block text-muted-foreground">{description}</span>}
        </span>
      )}
    </label>
  )
}
