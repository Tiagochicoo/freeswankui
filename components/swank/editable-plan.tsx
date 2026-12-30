"use client"

import * as React from "react"
import { Check, GripVertical, Plus, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { clock, ElapsedTime } from "@/components/swank/elapsed-time"
import { IconButton } from "@/components/swank/icon-button"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type PlanStep = { id: string; label: string; state?: "waiting" | "running" | "done" | "failed"; seconds?: number }
export type EditablePlanProps = {
  steps: PlanStep[]
  onStepsChange: (steps: PlanStep[]) => void
  /** Called when the person starts the plan. */ onRun: () => void
  onRetry?: (id: string) => void
  /** Turns editing off. */ running?: boolean
  className?: string
}

export function EditablePlan({ steps, onStepsChange, onRun, onRetry, running = false, className }: EditablePlanProps) {
  const [drag, setDrag] = React.useState<number>()
  const move = (from: number, to: number) => {
    if (to < 0 || to >= steps.length) return
    const next = [...steps]
    next.splice(to, 0, ...next.splice(from, 1))
    onStepsChange(next)
  }
  const done = steps.filter((step) => step.state === "done").length
  return (
    <section aria-label="Plan" className={cn("w-full rounded-2xl bg-card text-[13px] shadow-sm ring-1 ring-border/70", className)}>
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <h3 className="font-semibold">Plan</h3>
        <span className="text-muted-foreground tabular-nums">{running ? `${done} of ${steps.length} done` : `${steps.length} steps`}</span>
      </div>
      <ol className="px-2">
        {steps.map((step, i) => (
          <li
            key={step.id}
            draggable={!running}
            onDragStart={() => setDrag(i)}
            onDragEnd={() => setDrag(undefined)}
            onDragOver={(event) => {
              event.preventDefault()
              if (drag !== undefined && drag !== i) {
                move(drag, i)
                setDrag(i)
              }
            }}
            className={cn("group flex min-h-9 items-center gap-2 rounded-lg px-2", !running && "hover:bg-muted/60", drag === i && "opacity-50")}
          >
            {running ? (
              <span className="flex size-5 shrink-0 items-center justify-center">
                {step.state === "running" ? (
                  <Spinner label="Running" className="size-3.5 text-brand-600 dark:text-brand-400" />
                ) : step.state === "done" ? (
                  <Check aria-label="Done" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : step.state === "failed" ? (
                  <X aria-label="Failed" className="size-3.5 text-red-600 dark:text-red-400" />
                ) : (
                  <span aria-label="Waiting" role="img" className="size-2 rounded-full border-[1.5px] border-foreground/25" />
                )}
              </span>
            ) : (
              <button
                type="button"
                aria-label={`Move ${step.label}. Use the arrow keys.`}
                onKeyDown={(event) => {
                  const by = { ArrowUp: -1, ArrowDown: 1 }[event.key]
                  if (by) {
                    event.preventDefault()
                    move(i, i + by)
                  }
                }}
                className="flex size-5 shrink-0 cursor-grab items-center justify-center rounded-sm text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="text-xs tabular-nums group-hover:hidden group-focus-within:hidden">{i + 1}</span>
                <GripVertical className="hidden size-3.5 group-focus-within:block group-hover:block" />
              </button>
            )}
            {running ? (
              <span className={cn("min-w-0 flex-1", (step.state ?? "waiting") === "waiting" && "text-muted-foreground")}>
                {step.state === "running" ? <ShimmerText>{step.label}</ShimmerText> : step.label}
              </span>
            ) : (
              <input
                aria-label={`Step ${i + 1}`}
                value={step.label}
                placeholder="What should happen?"
                onChange={(event) => onStepsChange(steps.map((item) => (item.id === step.id ? { ...item, label: event.target.value } : item)))}
                className="h-8 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
              />
            )}
            {running ? (
              <span className="text-xs text-muted-foreground tabular-nums">
                {step.state === "running" ? (
                  <ElapsedTime />
                ) : step.state === "failed" ? (
                  <SwankButton size="sm" onClick={() => onRetry?.(step.id)}>
                    Retry
                  </SwankButton>
                ) : step.seconds ? (
                  clock(step.seconds)
                ) : (
                  ""
                )}
              </span>
            ) : (
              <IconButton
                small
                label={`Remove step ${i + 1}`}
                className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                onClick={() => onStepsChange(steps.filter((item) => item.id !== step.id))}
              >
                <X />
              </IconButton>
            )}
          </li>
        ))}
      </ol>
      {!running ? (
        <div className="flex items-center justify-between p-3">
          <SwankButton size="sm" variant="ghost" onClick={() => onStepsChange([...steps, { id: crypto.randomUUID(), label: "" }])}>
            <Plus />
            Add step
          </SwankButton>
          <SwankButton variant="primary" disabled={steps.length === 0 || steps.some((step) => !step.label.trim())} onClick={onRun}>
            Run plan
          </SwankButton>
        </div>
      ) : (
        <div className="p-4 pt-3">
          <div className="h-1 overflow-hidden rounded-full bg-foreground/8">
            <div
              className="h-full rounded-full bg-brand-600 transition-[width] duration-500 dark:bg-brand-500"
              style={{ width: `${(done / Math.max(1, steps.length)) * 100}%` }}
            />
          </div>
        </div>
      )}
    </section>
  )
}
