"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type ComparedStep = {
  id: string
  title: string
  /** Minutes. Leave out when nobody planned it. */ planned?: number
  /** Minutes. Leave out when it was skipped. */ actual?: number
  why?: string
}

export function EstimateCheck({ steps, className }: { steps: ComparedStep[]; className?: string }) {
  const [open, setOpen] = React.useState<string>()
  const most = Math.max(...steps.flatMap((step) => [step.planned ?? 0, step.actual ?? 0]))
  const sum = (key: "planned" | "actual") => steps.reduce((total, step) => total + (step[key] ?? 0), 0)
  const diff = sum("actual") - sum("planned")
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1">
        <p className="text-lg font-semibold tracking-[-0.02em] tabular-nums">{sum("actual")} min</p>
        <Badge tone={diff > 0 ? "red" : "green"}>
          {diff > 0 ? "+" : ""}
          {diff} min against the plan
        </Badge>
        <span className="ml-auto flex gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-4 rounded-sm bg-foreground/15" />
            Plan
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-4 rounded-sm bg-brand-600 dark:bg-brand-500" />
            Actual
          </span>
        </span>
      </div>
      <ul>
        {steps.map((step) => {
          const kind = step.planned === undefined ? "Not planned" : step.actual === undefined ? "Skipped" : undefined
          const over = (step.actual ?? 0) - (step.planned ?? 0)
          return (
            <li key={step.id} className="border-t border-border/70">
              <button
                type="button"
                disabled={!step.why}
                aria-expanded={step.why ? open === step.id : undefined}
                onClick={() => setOpen(open === step.id ? undefined : step.id)}
                className="grid w-full grid-cols-[1fr_72px] items-center gap-x-4 gap-y-2 rounded-sm py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring sm:grid-cols-[190px_1fr_72px]"
              >
                <span className={cn("flex min-w-0 items-center gap-2", kind === "Skipped" && "text-muted-foreground")}>
                  <span className={cn("truncate font-medium", kind === "Skipped" && "line-through")}>{step.title}</span>
                  {step.why && (
                    <ChevronDown
                      aria-hidden
                      className={cn("size-3.5 shrink-0 text-muted-foreground transition-[rotate]", open === step.id && "rotate-180")}
                    />
                  )}
                </span>
                <span aria-hidden className="space-y-1 max-sm:order-3 max-sm:col-span-2">
                  <span className="block h-2 rounded-sm bg-foreground/15" style={{ width: `${((step.planned ?? 0) / most) * 100}%` }} />
                  <span
                    className={cn(
                      "block h-2 rounded-sm transition-[width] duration-500",
                      kind ? "bg-violet-500" : over > 0 ? "bg-red-500" : "bg-brand-600 dark:bg-brand-500"
                    )}
                    style={{ width: `${((step.actual ?? 0) / most) * 100}%` }}
                  />
                </span>
                <span className="text-right text-xs tabular-nums">
                  {kind ? (
                    <span className="text-muted-foreground">{kind}</span>
                  ) : (
                    <span className={cn(over > 0 && "text-red-700 dark:text-red-400", over < 0 && "text-emerald-700 dark:text-emerald-400")}>
                      {over > 0 ? "+" : ""}
                      {over} min
                    </span>
                  )}
                </span>
              </button>
              <Collapse open={open === step.id}>
                <p className="pb-3 leading-5 text-muted-foreground">{step.why}</p>
              </Collapse>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
