import * as React from "react"

import { cn } from "@/lib/utils"

const dots = {
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  info: "bg-blue-500",
  neutral: "bg-muted-foreground/50",
}

const tints = {
  success: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  warning: "bg-amber-500/12 text-amber-800 dark:text-amber-400",
  danger: "bg-red-500/10 text-red-700 dark:text-red-400",
  info: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  neutral: "bg-muted text-muted-foreground",
}

export type StatusTone = keyof typeof dots

export type StatusPillProps = React.ComponentProps<"span"> & {
  tone?: StatusTone
  /** "outline" shows a dot in a hairline pill, "tint" fills the pill with the tone. */
  appearance?: "outline" | "tint"
}

export function StatusPill({ tone = "neutral", appearance = "outline", className, children, ...props }: StatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex h-5 shrink-0 items-center gap-1.5 rounded-md px-1.5 text-xs font-medium whitespace-nowrap",
        appearance === "tint" ? tints[tone] : "bg-background text-foreground ring-1 ring-inset ring-border dark:bg-input/30",
        className
      )}
      {...props}
    >
      {appearance === "outline" && <span aria-hidden className={cn("size-1.5 rounded-full", dots[tone])} />}
      {children}
    </span>
  )
}
