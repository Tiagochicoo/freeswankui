"use client"

import { Check, Hand } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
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
          <li key={step.label} aria-current={now ? "step" : undefined} className="relative pb-5 pl-8 last:pb-0">
            {i < steps.length - 1 && (
              <span aria-hidden className={cn("absolute top-6 -bottom-0.5 left-[9.5px] w-px", i < at ? "bg-emerald-600/40 dark:bg-emerald-500/40" : "bg-border")} />
            )}
            <span
              aria-hidden
              className={cn(
                "absolute top-0 left-0 flex size-5 items-center justify-center rounded-full",
                i < at
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                  : now
                    ? step.asks
                      ? "border-[1.5px] border-dashed border-amber-600 text-amber-700 dark:border-amber-500 dark:text-amber-400"
                      : ""
                    : "border-[1.5px] border-foreground/20"
              )}
            >
              {i < at ? (
                <Check className="size-3" strokeWidth={3} />
              ) : now && !step.asks ? (
                <Spinner className="size-4.5 text-blue-600 dark:text-blue-400" />
              ) : now ? (
                <Hand className="size-2.5" strokeWidth={2.5} />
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
            {/* The live lines grow open, so the steps under them slide instead of jumping. */}
            <Collapse open={now && Boolean(step.steps)}>
              <ul className="mt-2 space-y-1.5 rounded-xl bg-muted/60 px-3 py-2">
                {step.steps?.map((text, n) => (
                  <li key={text} className="text-muted-foreground transition-opacity duration-500 motion-safe:starting:opacity-0">
                    {now && n === step.steps!.length - 1 ? <ShimmerText>{text}</ShimmerText> : text}
                  </li>
                ))}
              </ul>
            </Collapse>
          </li>
        )
      })}
    </ol>
  )
}
