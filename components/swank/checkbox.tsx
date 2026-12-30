"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type CheckboxProps = Omit<React.ComponentProps<"input">, "type" | "checked" | "onChange"> & {
  label: React.ReactNode
  description?: string
  error?: string
  checked: boolean
  indeterminate?: boolean
  onCheckedChange: (checked: boolean) => void
  /** Draws the whole row as a card. */
  card?: boolean
}

export function Checkbox({ label, description, error, checked, indeterminate = false, onCheckedChange, card, className, ...props }: CheckboxProps) {
  return (
    <label
      className={cn(
        "group/box flex cursor-pointer gap-2.5 text-[13px] leading-5 has-disabled:cursor-default has-disabled:opacity-50",
        // A row is 20px high, so the area you can press reaches past it, behind the text and any link in it.
        !card && "relative isolate before:absolute before:-inset-x-1 before:-inset-y-1.5 before:-z-10 pointer-coarse:before:-inset-y-2.5",
        card && "rounded-2xl bg-card p-3.5 shadow-xs ring-1 ring-border/70 transition-colors hover:bg-muted/40 has-checked:bg-muted/50 has-checked:ring-foreground/20 has-disabled:hover:bg-card",
        className
      )}
    >
      <span className="relative mt-0.5 flex size-4 shrink-0">
        <input
          type="checkbox"
          checked={checked}
          aria-invalid={error ? true : undefined}
          ref={(node) => {
            if (node) node.indeterminate = indeterminate
          }}
          onChange={(event) => onCheckedChange(event.target.checked)}
          className="peer size-4 cursor-[inherit] appearance-none rounded-[min(5px,var(--radius,5px))] bg-background shadow-[inset_0_1px_2px_rgb(0_0_0/0.07)] ring-1 ring-foreground/28 transition-[background-color,box-shadow] duration-150 ring-inset checked:bg-primary checked:shadow-[0_1px_2px_rgb(0_0_0/0.2)] checked:ring-primary indeterminate:bg-primary indeterminate:ring-primary group-hover/box:not-checked:not-indeterminate:not-disabled:ring-foreground/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:not-checked:ring-red-500 motion-reduce:transition-none dark:not-checked:not-indeterminate:bg-input/30"
          {...props}
        />
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute inset-0 text-primary-foreground [stroke-dasharray:12] [stroke-dashoffset:12] transition-[stroke-dashoffset] duration-200 peer-checked:[stroke-dashoffset:0] peer-indeterminate:[stroke-dashoffset:0] motion-reduce:transition-none"
        >
          <path d={indeterminate ? "M4.5 8h7" : "m4.5 8.2 2.4 2.3 4.6-5"} />
        </svg>
      </span>
      <span className="min-w-0">
        <span className="font-medium">{label}</span>
        {description && <span className="block text-muted-foreground">{description}</span>}
        {error && <span className="block text-red-700 dark:text-red-400">{error}</span>}
      </span>
    </label>
  )
}
