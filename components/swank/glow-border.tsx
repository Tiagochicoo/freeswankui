import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@property --swank-lap { syntax: '<angle>'; inherits: false; initial-value: 0deg } @keyframes swank-lap { to { --swank-lap: 360deg } }"

/** A frame with a light that runs around its edge. */
export function GlowBorder({ colors = ["#6366f1", "#ec4899", "#f59e0b"], duration = 4, glow = true, className, children, ...props }: React.ComponentProps<"div"> & { colors?: string[]; duration?: number; glow?: boolean }) {
  const light = {
    backgroundImage: `conic-gradient(from var(--swank-lap), transparent 25%, ${colors.join(", ")}, transparent 80%)`,
    animationDuration: `${duration}s`,
  }
  const layer = "pointer-events-none absolute rounded-[inherit] motion-safe:animate-[swank-lap_linear_infinite]"
  return (
    <div className={cn("relative isolate rounded-2xl", className)} {...props}>
      <style href="swank-lap" precedence="default">{keyframes}</style>
      {glow && <div aria-hidden className={cn(layer, "-inset-1 -z-10 opacity-50 blur-xl")} style={light} />}
      <div aria-hidden className={cn(layer, "-inset-px bg-border")} style={light} />
      <div className="relative rounded-[inherit] bg-card text-card-foreground">{children}</div>
    </div>
  )
}
