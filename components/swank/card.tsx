"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type CardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  footer?: React.ReactNode
  /** Makes the whole card clickable. Buttons inside still work. */
  onOpen?: () => void
  selected?: boolean
}

export function Card({ title, description, action, footer, onOpen, selected, className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "relative min-w-0 rounded-2xl bg-card text-[13px] text-card-foreground shadow-xs ring-1 ring-border/70 transition-[background-color,box-shadow]",
        onOpen && "hover:shadow-sm hover:ring-border",
        selected && "bg-muted/60 ring-foreground/20",
        className
      )}
      {...props}
    >
      {title && (
        <div className="flex items-start justify-between gap-3 p-4">
          <div className="min-w-0">
            <h3 className="font-semibold tracking-[-0.01em]">
              {onOpen ? (
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={onOpen}
                  className="text-left outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
                >
                  {title}
                </button>
              ) : (
                title
              )}
            </h3>
            {description && <p className="mt-0.5 text-muted-foreground">{description}</p>}
          </div>
          {action && <div className="relative z-10 shrink-0">{action}</div>}
        </div>
      )}
      {children && <div className={cn("px-4 pb-4", !title && "pt-4")}>{children}</div>}
      {footer && (
        <div className="relative z-10 flex items-center gap-2 border-t border-border/70 px-4 py-2.5 text-xs text-muted-foreground">{footer}</div>
      )}
    </div>
  )
}
