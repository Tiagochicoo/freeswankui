import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes swank-shimmer { from { mask-position: 100% 0 } to { mask-position: 0% 0 } }"

/** Text with a soft light passing through it, in whatever color it inherits. It stands still under reduced motion. */
export function ShimmerText({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-block [mask-image:linear-gradient(100deg,#000_38%,#0005_50%,#000_62%)] [mask-size:250%_100%] motion-safe:animate-[swank-shimmer_1.8s_linear_infinite]",
        className
      )}
      {...props}
    >
      <style href="swank-shimmer" precedence="default">{keyframes}</style>
      {children}
    </span>
  )
}
