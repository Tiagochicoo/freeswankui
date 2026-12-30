"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type SliderProps = Omit<React.ComponentProps<"input">, "type" | "value" | "onChange" | "min" | "max" | "step"> & {
  label: string
  value: number
  onValueChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  /** How the value reads, such as (value) => `${value}%`. */
  format?: (value: number) => string
}

export function Slider({ label, value, onValueChange, min = 0, max = 100, step = 1, format = String, className, ...props }: SliderProps) {
  const id = React.useId()
  const share = ((value - min) / (max - min)) * 100
  return (
    <div className={cn("flex h-8 w-full items-center gap-3 text-[13px]", props.disabled && "opacity-50", className)}>
      <label htmlFor={id} className="shrink-0 text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={format(value)}
        onChange={(event) => onValueChange(Number(event.target.value))}
        className="h-5 min-w-0 flex-1 cursor-pointer appearance-none bg-transparent outline-none disabled:cursor-not-allowed [&::-moz-range-thumb]:size-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-blue-600 [&::-moz-range-thumb]:bg-background [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-(image:--track) [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-(image:--track) [&::-webkit-slider-thumb]:-mt-1.5 [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-blue-600 [&::-webkit-slider-thumb]:bg-background [&::-webkit-slider-thumb]:shadow-sm focus-visible:[&::-webkit-slider-thumb]:ring-3 focus-visible:[&::-webkit-slider-thumb]:ring-blue-500/35"
        style={
          {
            "--track": `linear-gradient(to right, var(--color-blue-600) ${share}%, color-mix(in oklab, currentColor 14%, transparent) ${share}%)`,
          } as React.CSSProperties
        }
        {...props}
      />
      <output htmlFor={id} className="min-w-8 text-right font-medium tabular-nums">
        {format(value)}
      </output>
    </div>
  )
}
