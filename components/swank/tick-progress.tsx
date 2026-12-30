import * as React from "react"

import { cn } from "@/lib/utils"

export type TickProgressProps = React.ComponentProps<"div"> & {
  /** 0 to 100 */
  value: number
  label: string
  ticks?: number
}

export function TickProgress({ value, label, ticks = 40, className, ...props }: TickProgressProps) {
  const filled = Math.round((Math.min(100, Math.max(0, value)) / 100) * ticks)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("flex h-5 w-full gap-[3px]", className)}
      {...props}
    >
      {Array.from({ length: ticks }, (_, i) => (
        <span key={i} className={cn("flex-1 rounded-[1px]", i < filled ? "bg-blue-600 dark:bg-blue-500" : "bg-foreground/12")} />
      ))}
    </div>
  )
}
