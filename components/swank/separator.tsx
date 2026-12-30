import * as React from "react"

import { cn } from "@/lib/utils"

export type SeparatorProps = {
  orientation?: "horizontal" | "vertical"
  /** Text in the middle of a horizontal line. */
  children?: React.ReactNode
  /** Hide it from screen readers. */
  decorative?: boolean
  className?: string
}

export function Separator({ orientation = "horizontal", children, decorative, className }: SeparatorProps) {
  const role = decorative ? { "aria-hidden": true } : { role: "separator", "aria-orientation": orientation }
  if (orientation === "vertical") return <span {...role} className={cn("inline-block w-px self-stretch bg-border", className)} />
  return (
    <div
      {...role}
      className={cn(
        "flex w-full items-center gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border",
        children && "after:h-px after:flex-1 after:bg-border",
        className
      )}
    >
      {children}
    </div>
  )
}
