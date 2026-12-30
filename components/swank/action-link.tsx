import * as React from "react"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

export type ActionLinkProps = React.ComponentProps<"a"> & { 
  tone?: "solid" | "outline" | "plain"
  /** An arrow at the end that moves forward on hover. */
  arrow?: boolean
  size?: "md" | "lg"
}

export function ActionLink({ tone = "solid", arrow, size = "md", className, children, ...props }: ActionLinkProps) {
  return (
    <a
      className={cn(
        "group/link relative inline-flex h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium whitespace-nowrap transition-[background-color,box-shadow,scale] duration-200 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring pointer-coarse:after:absolute pointer-coarse:after:-inset-0.5 active:scale-98 active:duration-75 motion-reduce:transition-none motion-reduce:active:scale-100 [&_svg]:size-4 [&_svg]:shrink-0",
        size === "lg" && "h-12 px-6 text-base",
        tone === "solid" && 
          "bg-foreground bg-linear-to-b from-white/15 to-white/0 text-background shadow-[0_1px_1px_rgb(0_0_0/0.12),0_4px_12px_-3px_rgb(0_0_0/0.3)] inset-shadow-[0_1px_0_rgb(255_255_255/0.2)] hover:bg-foreground/88 dark:from-white/70 dark:inset-shadow-[0_1px_0_rgb(255_255_255/0.9)]",
        tone === "outline" && 
          "bg-background bg-linear-to-b from-foreground/0 to-foreground/[0.025] shadow-[0_1px_2px_rgb(0_0_0/0.07)] ring-1 ring-border hover:bg-muted hover:ring-foreground/18 dark:bg-input/30 dark:from-white/5 dark:to-white/0 dark:hover:bg-input/50",
        tone === "plain" && 
          "h-auto rounded-md px-0 underline decoration-transparent underline-offset-4 transition-[text-decoration-color] after:absolute after:-inset-x-2 after:-inset-y-2.5 pointer-coarse:after:-inset-x-2 pointer-coarse:after:-inset-y-2.5 hover:decoration-current/40",
        className
      )}
      {...props}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="transition-transform duration-200 group-hover/link:translate-x-0.5 motion-reduce:transition-none" />}
    </a>
  )
}
