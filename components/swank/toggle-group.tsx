"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type ToggleOption = { value: string; label: string; icon?: React.ReactNode; disabled?: boolean }

export type ToggleGroupProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  label: string
  options: ToggleOption[]
  value: string[]
  onValueChange: (value: string[]) => void
  /** Allow several at once. */
  multiple?: boolean
  /** Keeps at least one chosen. */
  required?: boolean
  /** "tray" joins the buttons, "chips" keeps them apart. */
  appearance?: "tray" | "chips"
}

export function ToggleGroup({ label, options, value, onValueChange, multiple, required, appearance = "tray", className, ...props }: ToggleGroupProps) {
  const [stop, setStop] = React.useState(0)
  const press = (item: string) => {
    const next = value.includes(item) ? value.filter((other) => other !== item) : multiple ? [...value, item] : [item]
    if (next.length || !required) onValueChange(next)
  }
  // Skips what can't be pressed, in one direction.
  const seek = (from: number, step: number) => {
    for (let i = 0, at = from; i < options.length; i++, at += step) {
      const index = (at + options.length) % options.length
      if (!options[index].disabled) return index
    }
    return stop
  }
  const first = options[stop]?.disabled ? seek(0, 1) : stop
  return (
    <div
      {...props}
      role="group"
      aria-label={label}
      onKeyDown={(event) => {
        const moves: Record<string, number> = {
          ArrowRight: seek(first + 1, 1),
          ArrowLeft: seek(first - 1, -1),
          Home: seek(0, 1),
          End: seek(options.length - 1, -1),
        }
        const next = moves[event.key]
        if (next === undefined) return
        event.preventDefault()
        setStop(next)
        ;(event.currentTarget.children[next] as HTMLElement).focus()
      }}
      className={cn("inline-flex flex-wrap", appearance === "tray" ? "gap-0.5 rounded-[9px] bg-foreground/[0.055] p-0.5 inset-shadow-[0_1px_2px_rgb(0_0_0/0.05)] dark:bg-white/8 dark:inset-shadow-[0_1px_2px_rgb(0_0_0/0.3)]" : "gap-1.5", className)}
    >
      {options.map((option, i) => {
        const on = value.includes(option.value)
        return (
          <button
            key={option.value}
            type="button"
            disabled={option.disabled}
            tabIndex={i === first ? 0 : -1}
            aria-pressed={on}
            aria-label={option.icon ? option.label : undefined}
            title={option.icon ? option.label : undefined}
            onFocus={() => setStop(i)}
            onClick={() => press(option.value)}
            className={cn(
              "relative flex h-7 min-w-8 after:absolute after:-inset-y-0.5 after:inset-x-0 disabled:pointer-events-none disabled:opacity-40 cursor-pointer items-center justify-center gap-1.5 rounded-[7px] px-2 text-xs font-medium text-muted-foreground transition-[background-color,color,box-shadow,scale] duration-150 select-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring active:scale-96 motion-reduce:transition-none pointer-coarse:h-9 pointer-coarse:min-w-10 [&_svg]:size-3.5",
              appearance === "chips"
                ? "h-8 rounded-full bg-background px-3 shadow-[0_1px_2px_rgb(0_0_0/0.05)] ring-1 ring-border hover:ring-foreground/20 aria-pressed:bg-primary aria-pressed:bg-linear-to-b aria-pressed:from-white/13 aria-pressed:to-white/0 aria-pressed:text-primary-foreground aria-pressed:shadow-[0_1px_3px_rgb(0_0_0/0.22)] aria-pressed:ring-primary dark:bg-input/30 dark:aria-pressed:bg-primary dark:aria-pressed:from-white/70"
                : "hover:bg-foreground/4 aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-[0_1px_1px_rgb(0_0_0/0.05),0_2px_4px_rgb(0_0_0/0.08)] aria-pressed:ring-1 aria-pressed:ring-foreground/7 dark:aria-pressed:bg-white/16 dark:aria-pressed:ring-white/6"
            )}
          >
            {option.icon ?? option.label}
          </button>
        )
      })}
    </div>
  )
}
