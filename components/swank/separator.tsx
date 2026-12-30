import * as React from "react"

import { cn } from "@/lib/utils"

export type SeparatorProps = React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical"
  /** Where the text sits on a horizontal line. */
  align?: "start" | "center" | "end"
  /** Lets the ends of the line melt away. */
  fade?: boolean
  /** Hide it from screen readers. */
  decorative?: boolean
}

export function Separator({ orientation = "horizontal", align = "center", fade, decorative, className, children, ...props }: SeparatorProps) {
  // Text on the line is read as text, so only a bare line is a separator.
  const role = decorative ? { "aria-hidden": true } : children ? {} : { role: "separator", "aria-orientation": orientation }
  if (orientation === "vertical")
    return (
      <div
        {...role}
        {...props}
        className={cn("w-px shrink-0 self-stretch", fade ? "bg-linear-to-b from-transparent via-border to-transparent" : "bg-border", className)}
      />
    )
  return (
    <div
      {...role}
      {...props}
      className={cn(
        "flex w-full items-center gap-3 text-xs text-muted-foreground tabular-nums before:h-px before:flex-1 before:bg-border",
        children && "after:h-px after:flex-1 after:bg-border",
        children && align === "start" && "before:hidden",
        children && align === "end" && "after:hidden",
        fade &&
          (children
            ? "before:bg-linear-to-r before:from-transparent before:to-border before:bg-transparent after:bg-linear-to-l after:from-transparent after:to-border after:bg-transparent"
            : "before:bg-linear-to-r before:from-transparent before:via-border before:to-transparent before:bg-transparent"),
        className
      )}
    >
      {children}
    </div>
  )
}
