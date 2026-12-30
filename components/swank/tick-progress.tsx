import * as React from "react"

import { cn } from "@/lib/utils"

const tones = {
  info: "bg-brand-600 dark:bg-brand-500",
  success: "bg-emerald-600 dark:bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-600 dark:bg-red-500",
}

export type TickProgressProps = React.ComponentProps<"div"> & {
  /** 0 to 100 */
  value: number
  label: string
  ticks?: number
  tone?: keyof typeof tones
}

export function TickProgress({ value, label, ticks = 40, tone = "info", className, ...props }: TickProgressProps) {
  const percent = Math.min(100, Math.max(0, value))
  const filled = Math.round((percent / 100) * ticks)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("flex h-5 w-full gap-[3px]", className)}
      {...props}
    >
      {Array.from({ length: ticks }, (_, i) => (
        <span key={i} className={cn("flex-1 rounded-[1px] transition-colors duration-300 motion-reduce:transition-none", i < filled ? tones[tone] : "bg-foreground/12")} style={{ transitionDelay: `${i * 8}ms` }} />
      ))}
    </div>
  )
}
