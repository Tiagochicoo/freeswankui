import * as React from "react"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

const variants = {
  primary:
    "bg-primary bg-linear-to-b from-white/13 to-white/0 text-primary-foreground shadow-[0_1px_1px_rgb(0_0_0/0.12),0_2px_5px_-1px_rgb(0_0_0/0.22)] inset-shadow-[0_1px_0_rgb(255_255_255/0.2)] hover:bg-primary/85 active:bg-primary/90 active:shadow-none dark:from-white/70 dark:inset-shadow-[0_1px_0_rgb(255_255_255/0.9)]",
  outline:
    "bg-background bg-linear-to-b from-foreground/0 to-foreground/[0.025] text-foreground shadow-[0_1px_2px_rgb(0_0_0/0.07)] ring-1 ring-border hover:bg-muted/60 hover:ring-foreground/18 active:bg-muted active:shadow-none dark:bg-input/40 dark:from-white/5 dark:to-white/0 dark:shadow-[0_1px_2px_rgb(0_0_0/0.4)] dark:hover:bg-input/70 [&:has(+:popover-open:not([role=tooltip]))]:bg-muted [&:has(+:popover-open:not([role=tooltip]))]:shadow-none dark:[&:has(+:popover-open:not([role=tooltip]))]:bg-input",
  secondary: "bg-foreground/[0.055] text-secondary-foreground hover:bg-foreground/9 active:bg-foreground/12 dark:bg-white/10 dark:hover:bg-white/15 dark:active:bg-white/18",
  ghost:
    "text-muted-foreground hover:bg-foreground/[0.055] hover:text-foreground active:bg-foreground/9 dark:hover:bg-white/9 [&:has(+:popover-open:not([role=tooltip]))]:bg-foreground/[0.055] [&:has(+:popover-open:not([role=tooltip]))]:text-foreground",
  danger:
    "bg-red-500/10 text-red-700 inset-ring inset-ring-red-600/12 hover:bg-red-500/16 active:bg-red-500/20 dark:bg-red-500/15 dark:text-red-400 dark:inset-ring-red-400/15 dark:hover:bg-red-500/22",
}

const sizes = {
  sm: "h-7 gap-1.5 rounded-md px-2.5 text-xs",
  md: "h-8 gap-2 px-3 text-[13px]",
  lg: "h-10 gap-2 rounded-[10px] px-4 text-sm [&_svg]:size-4",
  icon: "size-8",
  "icon-sm": "size-7 rounded-md",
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
        "relative inline-flex shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-lg font-medium whitespace-nowrap transition-[background-color,color,scale,box-shadow] duration-200 ease-out select-none active:scale-[0.97] active:duration-75 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:pointer-events-none motion-reduce:transition-none motion-reduce:active:scale-100 [&_svg]:size-3.5 [&_svg]:shrink-0",
        // A larger press area than the button looks, most of all on touch screens.
        "after:absolute after:-inset-0.5 pointer-coarse:after:-inset-1.5",
        !loading && "disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && <Spinner />}
      {loading && !iconOnly ? <ShimmerText className="inline-flex items-center gap-[inherit] [&>svg]:hidden">{children}</ShimmerText> : !loading && children}
    </button>
  )
}
