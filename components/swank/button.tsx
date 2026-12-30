import * as React from "react"

import { cn } from "@/lib/utils"

const variants = {
  primary: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/85",
  outline: "bg-background text-foreground shadow-xs ring-1 ring-inset ring-border hover:bg-muted dark:bg-input/30",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/70",
  ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
}

const sizes = {
  sm: "h-7 gap-1.5 px-2.5 text-xs",
  md: "h-8 gap-2 px-3 text-[13px]",
  icon: "size-8",
  "icon-sm": "size-7",
}

export type SwankButtonProps = React.ComponentProps<"button"> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

export function SwankButton({ variant = "outline", size = "md", type = "button", className, ...props }: SwankButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-lg font-medium whitespace-nowrap outline-none transition-[background-color,color,scale] duration-150 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none [&_svg]:size-3.5 [&_svg]:shrink-0",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
}
