import * as React from "react"

import { cn } from "@/lib/utils"

const badgeTones = {
  gray: "bg-foreground/7 text-foreground/75",
  blue: "bg-blue-500/12 text-blue-700 dark:text-blue-300",
  green: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
  amber: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  red: "bg-red-500/12 text-red-700 dark:text-red-300",
  violet: "bg-violet-500/12 text-violet-700 dark:text-violet-300",
}

export type BadgeTone = keyof typeof badgeTones
export type BadgeProps = React.ComponentProps<"span"> & {
  tone?: BadgeTone
  /** A dot in the badge's color. It pulses when "live". */
  dot?: boolean | "live"
}

export function Badge({ tone = "gray", dot, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-5 shrink-0 items-center gap-1 rounded-md px-1.5 text-xs font-medium whitespace-nowrap [&_svg]:size-3",
        badgeTones[tone],
        className
      )}
      {...props}
    >
      {dot && (
        <span aria-hidden className={cn("mr-0.5 size-1.5 rounded-full bg-current", dot === "live" && "animate-pulse motion-reduce:animate-none")} />
      )}
      {children}
    </span>
  )
}

export function CountBadge({ count, max = 99, label, className }: { count: number; max?: number; label: string; className?: string }) {
  if (count <= 0) return null
  return (
    <span
      aria-label={`${count} ${label}`}
      className={cn(
        "inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-semibold text-white tabular-nums",
        className
      )}
    >
      {count > max ? `${max}+` : count}
    </span>
  )
}
