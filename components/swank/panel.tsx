import * as React from "react"

import { cn } from "@/lib/utils"

export function Panel({ className, ...props }: React.ComponentProps<"section">) {
  return <section className={cn("min-w-0 rounded-2xl bg-card text-card-foreground shadow-xs ring-1 ring-border/70", className)} {...props} />
}

export type PanelHeaderProps = {
  title: React.ReactNode
  description?: React.ReactNode
  /** Sits in a soft tile before the title. */
  icon?: React.ReactNode
  action?: React.ReactNode
  className?: string
}

export function PanelHeader({ title, description, icon, action, className }: PanelHeaderProps) {
  return (
    <header className={cn("flex flex-wrap items-start justify-between gap-3 p-4", className)}>
      <div className="flex min-w-0 items-center gap-3">
        {icon && (
          <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground [&_svg]:size-4">
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <h2 className="text-sm font-medium tracking-[-0.01em]">{title}</h2>
          {description && <p className="mt-0.5 text-[13px] text-muted-foreground">{description}</p>}
        </div>
      </div>
      {action}
    </header>
  )
}

/** A quiet last row for a note and an action. */
export function PanelFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return <footer className={cn("flex items-center justify-between gap-3 border-t border-border/70 px-4 py-3 text-[13px] text-muted-foreground", className)} {...props} />
}
