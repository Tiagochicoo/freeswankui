import * as React from "react"

import { cn } from "@/lib/utils"

export function Skeleton({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-hidden className={cn("block h-4 animate-pulse rounded-md bg-foreground/8 motion-reduce:animate-none", className)} {...props} />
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
