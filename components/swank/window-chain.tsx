import * as React from "react"
import { Check, MoveRight } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type RelayLeg = { id: string; tasks: string[]; /** What it writes for the next copy. */ note?: string }

export function WindowChain({
  agent,
  legs,
  at,
  className,
}: {
  agent: string
  legs: RelayLeg[]
  /** Tasks finished in total. */ at: number
  className?: string
}) {
  let before = 0
  return (
    <ol className={cn("flex w-full gap-3 overflow-x-auto p-1 text-[13px] max-sm:flex-col", className)}>
      {legs.map((leg, i) => {
        const done = Math.max(0, Math.min(leg.tasks.length, at - before))
        const started = at >= before
        const full = done === leg.tasks.length
        before += leg.tasks.length
        const fill = Math.round((done / leg.tasks.length) * (leg.note ? 92 : 60))
        return (
          <React.Fragment key={leg.id}>
            <li
              className={cn(
                "min-w-48 flex-1 rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70 transition-opacity duration-500",
                !started && "opacity-75"
              )}
            >
              <div className="flex items-center gap-2">
                <AgentMark name={agent} working={started && !full} />
                <span className="font-medium">
                  {agent} {i + 1}
                </span>
                <span className="ml-auto text-xs text-muted-foreground tabular-nums">{fill}%</span>
              </div>
              <div role="img" aria-label={`Memory ${fill}% full`} className="mt-3 h-1.5 overflow-hidden rounded-full bg-foreground/8">
                <div
                  className={cn(
                    "h-full rounded-full transition-[width,background-color] duration-700",
                    fill > 80 ? tones.amber.solid : tones.blue.solid
                  )}
                  style={{ width: `${fill}%` }}
                />
              </div>
              <ul className="mt-3 space-y-1.5">
                {leg.tasks.map((task, n) => (
                  <li key={task} className={cn("flex items-center gap-2", n > done && "text-muted-foreground")}>
                    {n < done ? (
                      <Check aria-label="Done" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                    ) : n === done && started ? (
                      <Spinner className="size-3.5 text-brand-600 dark:text-brand-400" />
                    ) : (
                      <span className="mx-1 size-1.5 rounded-full bg-foreground/20" />
                    )}
                    <span className="truncate">{task}</span>
                  </li>
                ))}
              </ul>
            </li>
            {leg.note && (
              <li
                className={cn(
                  "flex shrink-0 flex-col items-center justify-center gap-2 text-center text-xs transition-[width] duration-500 ease-out motion-reduce:transition-none max-sm:w-full!",
                  full ? "w-32" : "w-6"
                )}
              >
                {full && <span className="w-32 rounded-lg bg-amber-500/12 px-2.5 py-1.5 leading-4.5 text-balance text-amber-900 transition-opacity delay-200 duration-300 starting:opacity-0 dark:text-amber-200">{leg.note}</span>}
                <MoveRight aria-hidden className="size-4 text-muted-foreground max-sm:rotate-90" />
              </li>
            )}
          </React.Fragment>
        )
      })}
    </ol>
  )
}
