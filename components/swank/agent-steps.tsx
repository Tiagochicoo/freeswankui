"use client"

import * as React from "react"
import { Check, ChevronDown, LoaderCircle, Minus } from "lucide-react"

import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type AgentStep = {
  label: string
  detail?: React.ReactNode
  /** Names shown as chips under the step. */
  sources?: string[]
}

export type AgentStepsProps = {
  steps: AgentStep[]
  /** Steps finished so far. The next one shows as running. */
  completed?: number
  /** Heading once every step is done, such as "Worked for 12s". */
  summary: string
  /** The run ended early. The unfinished step stops spinning. */
  stopped?: boolean
  /** Source chips shown per step before the rest folds into a count. */
  maxSources?: number
  className?: string
}

/** An agent's work log. It opens while the agent works and can be folded once it is done. */
export function AgentSteps({ steps, completed = steps.length, summary, stopped = false, maxSources = 4, className }: AgentStepsProps) {
  const done = completed >= steps.length
  const running = !done && !stopped
  const [folded, setFolded] = React.useState(false)
  const shown = steps.slice(0, completed + 1)
  return (
    <div className={cn("text-[13px] leading-5", className)}>
      <button
        type="button"
        aria-expanded={!folded}
        onClick={() => setFolded(!folded)}
        className="-mx-1 inline-flex items-center gap-1.5 rounded px-1 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span role="status">{running ? <ShimmerText className="text-foreground">Working...</ShimmerText> : done ? summary : "Stopped"}</span>
        <ChevronDown aria-hidden className={cn("size-3.5 transition-[rotate] motion-reduce:transition-none", folded && "-rotate-90")} />
      </button>
      {!folded && (
        <ol className="mt-3">
          {shown.map((step, i) => {
            const active = i >= completed && running
            const extra = (step.sources?.length ?? 0) - maxSources
            return (
              <li
                key={i}
                className="relative flex gap-3 pb-4 transition-[opacity,translate] duration-300 ease-out last:pb-0 motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0"
              >
                {i < shown.length - 1 && <span aria-hidden className="absolute top-5.5 bottom-0.5 left-2 w-px bg-border" />}
                <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center">
                  {active ? (
                    <LoaderCircle aria-hidden className="size-4 animate-spin text-blue-600 motion-reduce:animate-none dark:text-blue-400" />
                  ) : (
                    <span className={cn("flex size-4 items-center justify-center rounded-full", i < completed ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" : "bg-muted text-muted-foreground")}>
                      {i < completed ? <Check aria-hidden className="size-2.5" strokeWidth={3} /> : <Minus aria-hidden className="size-2.5" strokeWidth={3} />}
                    </span>
                  )}
                </span>
                <div className="min-w-0">
                  <div className="font-medium">{active ? <ShimmerText>{step.label}</ShimmerText> : step.label}</div>
                  {step.detail && <div className="mt-0.5 text-muted-foreground">{step.detail}</div>}
                  {step.sources && (
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {step.sources.slice(0, maxSources).map((source) => (
                        <li key={source} className="flex h-6 items-center rounded-md bg-muted px-2 text-xs text-foreground/80">
                          {source}
                        </li>
                      ))}
                      {extra > 0 && <li className="flex h-6 items-center px-1 text-xs text-muted-foreground tabular-nums">+{extra} more</li>}
                    </ul>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}
