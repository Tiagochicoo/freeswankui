"use client"

import { Check } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { clock } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type TrailStep = { label: string; seconds?: number; steps?: string[]; /** Waits for the person here. */ asks?: boolean }
export type AgentTrailProps = { steps: TrailStep[]; /** Position of the current step. */ at: number; onApprove?: () => void; className?: string }

export function AgentTrail({ steps, at, onApprove, className }: AgentTrailProps) {
  return (
    <ol className={cn("w-full text-[13px]", className)}>
      {steps.map((step, i) => {
        const now = i === at
        return (
          <li key={step.label} aria-current={now ? "step" : undefined} className="relative pb-4 pl-7 last:pb-0">
            {i < steps.length - 1 && (
              <span aria-hidden className={cn("absolute top-5 bottom-0 left-[7.5px] w-px", i < at ? "bg-foreground/40" : "bg-border")} />
            )}
            <span
              aria-hidden
              className={cn(
                "absolute top-0.5 left-0 flex size-4 items-center justify-center rounded-full",
                i < at
                  ? "bg-foreground text-background"
                  : now
                    ? step.asks
                      ? "border-[1.5px] border-dashed border-amber-500"
                      : ""
                    : "border-[1.5px] border-foreground/20"
              )}
            >
              {i < at ? (
                <Check className="size-2.5" strokeWidth={3.5} />
              ) : now && !step.asks ? (
                <Spinner className="text-blue-600 dark:text-blue-400" />
              ) : null}
            </span>
            <div className="flex min-h-5 items-center gap-2">
              <span className={cn("flex-1", i > at && "text-muted-foreground", now && "font-medium")}>{step.label}</span>
              {now && step.asks ? (
                <SwankButton size="sm" onClick={onApprove}>
                  Approve
                </SwankButton>
              ) : (
                i < at && step.seconds !== undefined && <span className="text-xs text-muted-foreground tabular-nums">{clock(step.seconds)}</span>
              )}
            </div>
            {now && step.steps && (
              <ul className="mt-1.5 space-y-1.5 border-l border-border pl-3">
                {step.steps.map((text, n) => (
                  <li key={text} className="text-muted-foreground transition-opacity duration-500 starting:opacity-0">
                    {n === step.steps!.length - 1 ? <ShimmerText>{text}</ShimmerText> : text}
                  </li>
                ))}
              </ul>
            )}
          </li>
        )
      })}
    </ol>
  )
}
