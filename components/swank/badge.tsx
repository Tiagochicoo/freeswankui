import * as React from "react"

import { cn } from "@/lib/utils"

/** One set of tones for badges, bars, lines and marks. "blue" is the highlight color, so it follows your theme. */
export const tones = {
  gray: { soft: "bg-foreground/7 text-foreground/75", solid: "bg-foreground/35", stroke: "stroke-foreground/30", text: "text-muted-foreground" },
  blue: {
    soft: "bg-brand-500/12 text-brand-700 dark:text-brand-300",
    solid: "bg-brand-600 dark:bg-brand-500",
    stroke: "stroke-brand-500",
    text: "text-brand-700 dark:text-brand-400",
  },
  green: {
    soft: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
    solid: "bg-emerald-600 dark:bg-emerald-500",
    stroke: "stroke-emerald-500",
    text: "text-emerald-700 dark:text-emerald-400",
  },
  amber: {
    soft: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
    solid: "bg-amber-500",
    stroke: "stroke-amber-500",
    text: "text-amber-800 dark:text-amber-400",
  },
  red: {
    soft: "bg-red-500/12 text-red-700 dark:text-red-300",
    solid: "bg-red-600 dark:bg-red-500",
    stroke: "stroke-red-500",
    text: "text-red-700 dark:text-red-400",
  },
  violet: {
    soft: "bg-violet-500/12 text-violet-700 dark:text-violet-300",
    solid: "bg-violet-600 dark:bg-violet-500",
    stroke: "stroke-violet-500",
    text: "text-violet-700 dark:text-violet-400",
  },
}

export type Tone = keyof typeof tones
export type BadgeTone = Tone
export type BadgeProps = React.ComponentProps<"span"> & {
  tone?: BadgeTone
  /** "tint" fills the badge with its tone. "outline" is a hairline badge with a dot in its tone. */
  appearance?: "tint" | "outline"
  /** A dot in the badge's tone. "live" makes it pulse, for something happening right now. On by default when outlined. */
  dot?: boolean | "live"
  /** Replaces the dot. */
  icon?: React.ReactNode
}

export function Badge({ tone = "gray", appearance = "tint", dot = appearance === "outline", icon, className, children, ...props }: BadgeProps) {
  const fill = appearance === "tint" ? "bg-current" : tones[tone].solid
  return (
    <span
      className={cn(
        "inline-flex h-5 shrink-0 items-center gap-1 rounded-md px-1.5 text-xs font-medium whitespace-nowrap [&_svg]:size-3 [&_svg]:shrink-0",
        appearance === "tint" ? tones[tone].soft : "bg-background text-foreground ring-1 ring-border ring-inset dark:bg-input/30",
        className
      )}
      {...props}
    >
      {icon ??
        (dot && (
          <span aria-hidden className="relative mr-0.5 size-1.5 shrink-0">
            {dot === "live" && <span className={cn("absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping", fill)} />}
            <span className={cn("absolute inset-0 rounded-full", fill)} />
          </span>
        ))}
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
