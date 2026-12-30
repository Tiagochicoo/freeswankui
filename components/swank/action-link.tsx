import * as React from "react"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

export type ActionLinkProps = React.ComponentProps<"a"> & { tone?: "solid" | "outline" | "plain"; arrow?: boolean }

export function ActionLink({ tone = "solid", arrow, className, children, ...props }: ActionLinkProps) {
  return (
    <a
      className={cn(
        "group/link inline-flex h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium whitespace-nowrap transition-[background-color,box-shadow,scale] outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-98 [&_svg]:size-4",
        tone === "solid" && "bg-foreground text-background shadow-sm hover:bg-foreground/88",
        tone === "outline" && "bg-background shadow-xs ring-1 ring-border hover:bg-muted dark:bg-input/30 dark:hover:bg-input/50",
        tone === "plain" && "h-auto rounded-md px-0 underline-offset-4 hover:underline",
        className
      )}
      {...props}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="transition-transform group-hover/link:translate-x-0.5 motion-reduce:transition-none" />}
    </a>
  )
}
