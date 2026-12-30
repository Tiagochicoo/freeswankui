import * as React from "react"

import { cn } from "@/lib/utils"

export type SpinnerProps = React.ComponentProps<"svg"> & {
  /** Read out by screen readers. Leave out when text next to it says the same. */
  label?: string
}

export function Spinner({ label, className, ...props }: SpinnerProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      role={label ? "status" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("size-4 animate-spin motion-reduce:[animation-duration:3s]", className)}
      {...props}
    >
      <circle cx="8" cy="8" r="6" opacity="0.2" />
      <path d="M8 2a6 6 0 0 1 6 6" />
    </svg>
  )
}
