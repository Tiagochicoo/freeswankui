import * as React from "react"

import { cn } from "@/lib/utils"

const sheet =
  "bg-background bg-linear-to-b from-foreground/0 to-foreground/4 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_14px_-4px_rgb(0_0_0/0.14)] ring-1 ring-foreground/10 dark:bg-neutral-800 dark:from-white/6 dark:to-white/0 dark:shadow-[0_6px_14px_-4px_rgb(0_0_0/0.6)] dark:inset-shadow-[0_1px_0_rgb(255_255_255/0.08)]"

export type EmptyStateProps = {
  icon?: React.ReactNode
  title: string
  description?: string
  /** The button for the first step. */
  action?: React.ReactNode
  /** Draws a dashed frame. */
  framed?: boolean
  className?: string
}

export function EmptyState({ icon, title, description, action, framed, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center px-6 py-10 text-center text-[13px]",
        framed && "rounded-2xl border border-dashed border-foreground/20 bg-muted/20",
        className
      )}
    >
      {icon && (
        <span aria-hidden className="relative mb-5 flex h-12 w-24 items-end justify-center">
          {/* Two blank cards fanned out behind the icon. */}
          <span className={cn(sheet, "absolute bottom-1 left-3 size-9 -rotate-14 rounded-[10px] opacity-75")} />
          <span className={cn(sheet, "absolute right-3 bottom-1 size-9 rotate-14 rounded-[10px] opacity-75")} />
          <span className={cn(sheet, "relative flex size-11 items-center justify-center rounded-xl text-foreground/80 [&_svg]:size-5")}>{icon}</span>
        </span>
      )}
      <p className="text-sm font-semibold tracking-[-0.01em]">{title}</p>
      {description && <p className="mt-1 max-w-72 leading-5 text-pretty text-muted-foreground">{description}</p>}
      {action && <div className="mt-5 flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  )
}
