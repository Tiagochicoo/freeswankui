import * as React from "react"

import { cn } from "@/lib/utils"

export function Panel({ className, ...props }: React.ComponentProps<"section">) {
  return <section className={cn("min-w-0 rounded-xl bg-card text-card-foreground ring-1 ring-border/70", className)} {...props} />
}

export type PanelHeaderProps = {
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  className?: string
}

export function PanelHeader({ title, description, action, className }: PanelHeaderProps) {
  return (
    <header className={cn("flex flex-wrap items-start justify-between gap-3 p-4", className)}>
      <div className="min-w-0">
        <h2 className="text-sm font-semibold tracking-[-0.01em]">{title}</h2>
        {description && <p className="mt-0.5 text-[13px] text-muted-foreground">{description}</p>}
      </div>
      {action}
    </header>
  )
}
