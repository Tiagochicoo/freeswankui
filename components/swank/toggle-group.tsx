"use client"

import * as React from "react"


import { cn } from "@/lib/utils"

export type ToggleOption = { value: string; label: string; icon?: React.ReactNode }

export type ToggleGroupProps = {
  label: string
  options: ToggleOption[]
  value: string[]
  onValueChange: (value: string[]) => void
  /** Allow several at once. */
  multiple?: boolean
  /** "tray" joins the buttons, "chips" keeps them apart. */
  appearance?: "tray" | "chips"
  className?: string
}

export function ToggleGroup({ label, options, value, onValueChange, multiple, appearance = "tray", className }: ToggleGroupProps) {
  const [stop, setStop] = React.useState(0)
  return (
    <div
      role="group"
      aria-label={label}
      onKeyDown={(event) => {
        const direction = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
        if (!direction) return
        const next = (stop + direction + options.length) % options.length
        setStop(next)
        ;(event.currentTarget.children[next] as HTMLElement).focus()
      }}
      className={cn("inline-flex flex-wrap", appearance === "tray" ? "gap-0.5 rounded-lg bg-muted p-0.5" : "gap-1.5", className)}
    >
      {options.map((option, i) => {
        const on = value.includes(option.value)
        return (
          <button
            key={option.value}
            type="button"
            tabIndex={i === stop ? 0 : -1}
            aria-pressed={on}
            aria-label={option.icon ? option.label : undefined}
            title={option.icon ? option.label : undefined}
            onFocus={() => setStop(i)}
            onClick={() => onValueChange(on ? value.filter((item) => item !== option.value) : multiple ? [...value, option.value] : [option.value])}
            className={cn(
              "flex h-7 min-w-7 items-center justify-center rounded-md px-2 text-xs font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-3.5",
              appearance === "chips"
                ? "h-8 rounded-lg px-3 ring-1 ring-border aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:ring-primary"
                : "aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-xs dark:aria-pressed:bg-input"
            )}
          >
            {option.icon ?? option.label}
          </button>
        )
      })}
    </div>
  )
}
