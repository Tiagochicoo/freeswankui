import * as React from "react"

import { cn } from "@/lib/utils"

const dots = {
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  info: "bg-blue-500",
  purple: "bg-violet-500",
  neutral: "bg-muted-foreground/50",
}

const tints = {
  success: "bg-emerald-500/12 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400",
  warning: "bg-amber-500/15 text-amber-800 dark:text-amber-400",
  danger: "bg-red-500/10 text-red-700 dark:bg-red-500/15 dark:text-red-400",
  info: "bg-blue-500/10 text-blue-700 dark:bg-blue-500/18 dark:text-blue-300",
  purple: "bg-violet-500/12 text-violet-700 dark:bg-violet-500/18 dark:text-violet-300",
  neutral: "bg-muted text-muted-foreground",
}

export type StatusTone = keyof typeof dots

export type StatusPillProps = React.ComponentProps<"span"> & {
  tone?: StatusTone
  /** "outline" shows a dot in a hairline pill, "tint" fills the pill with the tone. */
  appearance?: "outline" | "tint"
  /** A pulsing dot, for something happening right now. */
  live?: boolean
  /** Replaces the dot. */
  icon?: React.ReactNode
}

export function StatusPill({ tone = "neutral", appearance = "outline", live = false, icon, className, children, ...props }: StatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex h-5 shrink-0 items-center gap-1.5 rounded-md px-1.5 text-xs font-medium whitespace-nowrap [&_svg]:size-3 [&_svg]:shrink-0",
        appearance === "tint" ? tints[tone] : "bg-background text-foreground ring-1 ring-inset ring-border dark:bg-input/30",
        className
      )}
      {...props}
    >
      {icon ??
        ((live || appearance === "outline") && (
          <span aria-hidden className="relative size-1.5">
            {live && <span className={cn("absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping", dots[tone])} />}
            <span className={cn("absolute inset-0 rounded-full", dots[tone])} />
          </span>
        ))}
      {children}
    </span>
  )
}
