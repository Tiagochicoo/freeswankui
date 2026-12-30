import * as React from "react"
import { LoaderCircle } from "lucide-react"

import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

const variants = {
  primary: "bg-primary text-primary-foreground shadow-sm inset-shadow-[0_1px_0_rgb(255_255_255/0.16)] hover:bg-primary/88",
  outline: "bg-background text-foreground shadow-xs ring-1 ring-border hover:bg-muted dark:bg-input/40 dark:hover:bg-input/70",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/70",
  ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
  danger: "bg-red-500/10 text-red-700 hover:bg-red-500/16 dark:bg-red-500/15 dark:text-red-400 dark:hover:bg-red-500/22",
}

const sizes = {
  sm: "h-7 gap-1.5 px-2.5 text-xs",
  md: "h-8 gap-2 px-3 text-[13px]",
  lg: "h-10 gap-2 rounded-xl px-4 text-sm [&_svg]:size-4",
  icon: "size-8",
  "icon-sm": "size-7",
}

export type SwankButtonProps = React.ComponentProps<"button"> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  /** Shows a spinner, keeps the label readable and blocks clicks. */
  loading?: boolean
}

export function SwankButton({ variant = "outline", size = "md", type = "button", loading = false, disabled, className, children, ...props }: SwankButtonProps) {
  const iconOnly = size.startsWith("icon")
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-lg font-medium whitespace-nowrap outline-none transition-[background-color,color,scale] duration-150 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none motion-reduce:transition-none [&_svg]:size-3.5 [&_svg]:shrink-0",
        !loading && "disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && <LoaderCircle aria-hidden className="animate-spin motion-reduce:animate-none" />}
      {loading && !iconOnly ? <ShimmerText>{children}</ShimmerText> : !loading && children}
    </button>
  )
}
