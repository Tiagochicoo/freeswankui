"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type SegmentedControlProps<T extends string> = {
  label: string
  options: readonly (T | { value: T; label: React.ReactNode; disabled?: boolean })[]
  value: T
  onValueChange: (value: T) => void
  className?: string
}

/** A radio group drawn as one track. Arrow keys move the choice, and the raised part slides to it. */
export function SegmentedControl<T extends string>({ label, options, value, onValueChange, className }: SegmentedControlProps<T>) {
  const name = React.useId()
  const root = React.useRef<HTMLDivElement>(null)
  const [thumb, setThumb] = React.useState<{ left: number; width: number }>()
  React.useLayoutEffect(() => {
    const measure = () => {
      const item = root.current?.querySelector<HTMLElement>("label:has(:checked)")
      setThumb(item?.offsetWidth ? { left: item.offsetLeft, width: item.offsetWidth } : undefined)
    }
    measure()
    const observer = new ResizeObserver(measure)
    root.current?.querySelectorAll("label").forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [value, options.length])
  return (
    <div
      ref={root}
      role="radiogroup"
      aria-label={label}
      className={cn(
        "relative isolate inline-flex h-8 items-center gap-0.5 rounded-[9px] bg-foreground/[0.055] p-0.5 inset-shadow-[0_1px_2px_rgb(0_0_0/0.05)] dark:bg-white/8 dark:inset-shadow-[0_1px_2px_rgb(0_0_0/0.3)]",
        className
      )}
    >
      {thumb && (
        <span
          aria-hidden
          className="absolute inset-y-0.5 -z-10 rounded-[7px] bg-background shadow-[0_1px_1px_rgb(0_0_0/0.05),0_2px_4px_rgb(0_0_0/0.08)] ring-1 ring-foreground/7 transition-[left,width] duration-250 ease-[cubic-bezier(0.25,1.15,0.5,1)] motion-reduce:transition-none dark:bg-white/16 dark:shadow-[0_1px_3px_rgb(0_0_0/0.4)] dark:ring-white/6 dark:inset-shadow-[0_1px_0_rgb(255_255_255/0.08)]"
          style={thumb}
        />
      )}
      {options.map((option) => {
        const item = typeof option === "string" ? { value: option, label: option, disabled: false } : option
        return (
          <label
            key={item.value}
            className="relative flex h-7 cursor-pointer items-center justify-center gap-1.5 rounded-[7px] px-2.5 text-xs font-medium whitespace-nowrap text-muted-foreground transition-colors select-none hover:text-foreground has-checked:text-foreground has-focus-visible:outline-2 has-focus-visible:outline-ring has-disabled:pointer-events-none has-disabled:opacity-45 pointer-coarse:before:absolute pointer-coarse:before:-inset-y-1.5 pointer-coarse:before:inset-x-0 [&_svg]:size-3.5"
          >
            <input
              type="radio"
              name={name}
              value={item.value}
              checked={item.value === value}
              disabled={item.disabled}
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
