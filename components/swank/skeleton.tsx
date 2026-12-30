import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes swank-sweep{60%,100%{transform:translateX(200%)}}"

/** Size it with a class. A soft light passes over it, and it stands still under reduced motion. */
export function Skeleton({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span aria-hidden className={cn("relative block h-4 overflow-hidden rounded-md bg-foreground/8", className)} {...props}>
      <style href="swank-sweep" precedence="default">{keyframes}</style>
      <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-background/65 to-transparent motion-safe:animate-[swank-sweep_1.8s_ease-in-out_infinite] dark:via-white/8" />
    </span>
  )
}

export type LoadingProps = {
  loading: boolean
  /** The skeleton. */
  fallback: React.ReactNode
  /** How long to wait before the skeleton fades in, in milliseconds. */
  delay?: number
  children: React.ReactNode
}

export function Loading({ loading, fallback, delay = 200, children }: LoadingProps) {
  if (!loading) return children
  return (
    <div role="status" aria-label="Loading" className="transition-opacity duration-300 starting:opacity-0" style={{ transitionDelay: `${delay}ms` }}>
      {fallback}
    </div>
  )
}
