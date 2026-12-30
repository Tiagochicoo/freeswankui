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
          className="peer h-5 w-8.5 cursor-[inherit] appearance-none rounded-full bg-foreground/18 inset-shadow-[0_1px_2px_rgb(0_0_0/0.14)] transition-colors duration-200 group-hover:not-checked:not-disabled:bg-foreground/26 checked:bg-brand-600 dark:bg-white/18 dark:group-hover:not-checked:not-disabled:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:checked:bg-brand-500"
          {...props}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white bg-linear-to-b from-white to-neutral-100 shadow-[0_0_0_0.5px_rgb(0_0_0/0.08),0_1px_1px_rgb(0_0_0/0.12),0_2px_4px_rgb(0_0_0/0.18)] transition-all duration-250 ease-[cubic-bezier(0.3,1.25,0.5,1)] peer-enabled:group-active:w-5 peer-checked:left-[calc(100%-2px)] peer-checked:-translate-x-full motion-reduce:transition-none"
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
