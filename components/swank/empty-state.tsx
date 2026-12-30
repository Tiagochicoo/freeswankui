import * as React from "react"

import { cn } from "@/lib/utils"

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
        framed && "rounded-xl border border-dashed border-foreground/20",
        className
      )}
    >
      {icon && (
        <span
          aria-hidden
          className="mb-4 flex size-10 items-center justify-center rounded-xl bg-background text-muted-foreground shadow-xs ring-1 ring-border [&_svg]:size-4.5 dark:bg-input/30"
        >
          {icon}
        </span>
      )}
      <p className="font-semibold">{title}</p>
      {description && <p className="mt-1 max-w-64 text-pretty text-muted-foreground">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
