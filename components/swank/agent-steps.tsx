"use client"

import * as React from "react"
import { Check, ChevronDown, Hand, Minus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { clock } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type AgentStep = {
  label: string
  detail?: React.ReactNode
  /** Names shown as chips under the step. */
  sources?: string[]
  /** How long it took. Shown once the step is done. */
  seconds?: number
  /** What it is doing right now, line by line. Shown while the step runs. */
  lines?: string[]
  /** Waits here until the person approves. */
  asks?: boolean
}

export type AgentStepsProps = Omit<React.ComponentProps<"div">, "children"> & {
  steps: AgentStep[]
  /** Steps finished so far. The next one shows as running. */
  completed?: number
  /** Heading once every step is done, such as "Worked for 12s". Leave it out for a plain list without a heading. */
  summary?: string
  /** The run ended early. The unfinished step stops spinning. */
  stopped?: boolean
  /** Lists the steps still to come, in gray. */
  upcoming?: boolean
  /** Runs when the person approves a step that asks. */
  onApprove?: (step: AgentStep) => void
  /** Source chips shown per step before the rest folds into a count. */
  maxSources?: number
}

/** An agent's work log. It opens while the agent works and can be folded once it is done. */
export function AgentSteps({
  steps,
  completed = steps.length,
  summary,
  stopped = false,
  upcoming = false,
  onApprove,
  maxSources = 4,
  className,
  ...props
}: AgentStepsProps) {
  const id = React.useId()
  const done = completed >= steps.length
  const running = !done && !stopped
  const waiting = running && Boolean(steps[completed]?.asks)
  const [folded, setFolded] = React.useState(false)
  const shown = upcoming ? steps : steps.slice(0, completed + 1)
  const list = (
    <ol className={cn(summary !== undefined && "pt-3")}>
      {shown.map((step, i) => {
        const past = i < completed
        const active = i === completed && running
        const extra = (step.sources?.length ?? 0) - maxSources
        return (
          <li
            key={i}
            aria-current={active ? "step" : undefined}
            className="relative flex gap-3 pb-4 transition-[opacity,translate] duration-300 ease-out last:pb-0 motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0"
          >
            {i < shown.length - 1 && (
              <span aria-hidden className={cn("absolute top-6 bottom-0.5 left-[8.5px] w-px transition-colors duration-300", past ? "bg-emerald-600/35 dark:bg-emerald-400/35" : "bg-border")} />
            )}
            <span
              aria-hidden
              className={cn(
                "mt-px flex size-4.5 shrink-0 items-center justify-center rounded-full",
                past && "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
                active && step.asks && "border-[1.5px] border-dashed border-amber-600 text-amber-700 dark:border-amber-500 dark:text-amber-400",
                i > completed && "border-[1.5px] border-foreground/20",
                i === completed && stopped && "bg-muted text-muted-foreground"
              )}
            >
              {past ? (
                <Check className="size-2.75" strokeWidth={3} />
              ) : active && step.asks ? (
                <Hand className="size-2.5" strokeWidth={2.5} />
              ) : active ? (
                <Spinner className="size-4.5 text-brand-600 dark:text-brand-400" />
              ) : (
                i === completed && <Minus className="size-2.75" strokeWidth={3} />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex min-h-5 items-center gap-3">
                <span className={cn("min-w-0 flex-1 font-medium", i > completed && "font-normal text-muted-foreground")}>
                  {active && !step.asks ? <ShimmerText>{step.label}</ShimmerText> : step.label}
                </span>
                {active && step.asks ? (
                  <SwankButton size="sm" className="-my-1" onClick={() => onApprove?.(step)}>
                    Approve
                  </SwankButton>
                ) : (
                  past && step.seconds !== undefined && <span className="text-xs text-muted-foreground tabular-nums">{clock(step.seconds)}</span>
                )}
              </div>
              {i <= completed && step.detail && <div className="mt-0.5 text-muted-foreground">{step.detail}</div>}
              {i <= completed && step.sources && (
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {step.sources.slice(0, maxSources).map((source) => (
                    <li key={source} className="flex h-6 items-center rounded-md bg-muted px-2 text-xs text-foreground/80">
                      {source}
                    </li>
                  ))}
                  {extra > 0 && <li className="flex h-6 items-center px-1 text-xs text-muted-foreground tabular-nums">+{extra} more</li>}
                </ul>
              )}
              {/* The live lines grow open, so the steps under them slide instead of jumping. */}
              {step.lines && (
                <Collapse open={active}>
                  <ul className="mt-2 space-y-1 rounded-lg bg-muted/60 px-3 py-2">
                    {step.lines.map((text, n) => (
                      <li key={text} className="text-muted-foreground transition-opacity duration-500 motion-safe:starting:opacity-0">
                        {active && n === step.lines!.length - 1 ? <ShimmerText>{text}</ShimmerText> : text}
                      </li>
                    ))}
                  </ul>
                </Collapse>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
  return (
    <div className={cn("text-[13px] leading-5", className)} {...props}>
      {summary === undefined ? (
        list
      ) : (
        <>
          <button
            type="button"
            aria-expanded={!folded}
            aria-controls={id}
            onClick={() => setFolded(!folded)}
            className="relative -mx-1 inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-1 text-muted-foreground transition-colors outline-none after:absolute after:-inset-1.5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span role="status">
              {waiting ? <span className="text-foreground">Waiting for you</span> : running ? <ShimmerText className="text-foreground">Working...</ShimmerText> : done ? summary : "Stopped"}
            </span>
            <ChevronDown aria-hidden className={cn("size-3.5 transition-[rotate] duration-200 motion-reduce:transition-none", folded && "-rotate-90")} />
          </button>
          <div id={id}>
            <Collapse open={!folded}>{list}</Collapse>
          </div>
        </>
      )}
    </div>
  )
}
