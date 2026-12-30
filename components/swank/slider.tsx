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

const track =
  "[&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-(image:--track) [&::-webkit-slider-runnable-track]:shadow-[inset_0_1px_1px_rgb(0_0_0/0.08)] [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-(image:--track)"
const thumb =
  "[&::-webkit-slider-thumb]:-mt-[6px] [&::-webkit-slider-thumb]:size-4.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:bg-linear-to-b [&::-webkit-slider-thumb]:from-white [&::-webkit-slider-thumb]:to-neutral-100 [&::-webkit-slider-thumb]:shadow-(--thumb) [&::-webkit-slider-thumb]:transition-shadow [&::-webkit-slider-thumb]:duration-150 [&::-moz-range-thumb]:size-4.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-(--thumb) [&::-moz-range-thumb]:transition-shadow"
const halo =
  "[--halo:0_0_0_0_transparent] hover:[--halo:0_0_0_4px_--alpha(var(--brand-500)/16%)] focus-visible:[--halo:0_0_0_3px_--alpha(var(--brand-500)/45%)] active:[--halo:0_0_0_6px_--alpha(var(--brand-500)/22%)]"

export function Slider({ label, value, onValueChange, min = 0, max = 100, step = 1, format = String, className, id: given, style, ...props }: SliderProps) {
  const own = React.useId()
  const id = given ?? own
  const share = max > min ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0
  // The middle of the thumb stops half a thumb short of each end.
  const stop = `calc(9px + ${share} * (100% - 18px))`
  return (
    <div className={cn("flex h-8 w-full items-center gap-3 text-[13px] pointer-coarse:h-10", props.disabled && "opacity-50", className)}>
      <label htmlFor={id} className="min-w-16 shrink-0 text-muted-foreground">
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
        className={cn("h-full min-w-0 flex-1 cursor-pointer appearance-none bg-transparent outline-none disabled:cursor-not-allowed", track, thumb, halo)}
        style={
          {
            "--track": `linear-gradient(to right, var(--brand-600) ${stop}, color-mix(in oklab, currentColor 13%, transparent) ${stop})`,
            "--thumb": "var(--halo), 0 0 0 0.5px rgb(0 0 0 / 0.14), 0 1px 1px rgb(0 0 0 / 0.1), 0 2px 5px rgb(0 0 0 / 0.2)",
            ...style,
          } as React.CSSProperties
        }
        {...props}
      />
      <output htmlFor={id} className="min-w-9 text-right font-medium tabular-nums">
        {format(value)}
      </output>
    </div>
  )
}
