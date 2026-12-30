import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes swank-shimmer { from { mask-position: 100% 0 } to { mask-position: 0% 0 } }"

export type ShimmerTextProps = React.ComponentProps<"span"> & {
  /** Set it to false when the work is done. The text stays where it is. */
  active?: boolean
  /** How long one pass takes. Give a long line more time. */
  seconds?: number
}

/** Text with a soft light passing through it, in whatever color it inherits. It stands still under reduced motion. */
export function ShimmerText({ active = true, seconds = 1.8, className, style, children, ...props }: ShimmerTextProps) {
  return (
    <span
      className={cn(
        "inline-block",
        active &&
          "motion-safe:animate-[swank-shimmer_1.8s_linear_infinite] motion-safe:[mask-image:linear-gradient(100deg,#000_38%,#0005_50%,#000_62%)] motion-safe:[mask-size:250%_100%]",
        className
      )}
      style={seconds === 1.8 ? style : { animationDuration: `${seconds}s`, ...style }}
      {...props}
    >
      <style href="swank-shimmer" precedence="default">{keyframes}</style>
      {children}
    </span>
  )
}
