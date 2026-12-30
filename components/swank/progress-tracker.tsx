"use client"

import * as React from "react"
import { ChevronRight, CircleCheck } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { TickProgress } from "@/components/swank/tick-progress"
import { cn } from "@/lib/utils"

export type TrackerStep = {
  id: string
  label: string
  /** Shown while the step is open. */
  detail?: string
  /** A button on the next step, for the place where it gets done. */
  action?: { label: string; onClick: () => void }
}
export type TrackerGroup = { title: string; steps: TrackerStep[] }

export type ProgressTrackerProps = Omit<React.ComponentProps<"section">, "title" | "onToggle"> & {
  title: string
  /** One short list. */
  steps?: TrackerStep[]
  /** A longer list in sections. One is open at a time, and a finished one makes way for the next. */
  groups?: TrackerGroup[]
  /** Ids of the finished steps. */
  done: string[]
  onToggle: (id: string) => void
  /** Ticks if there are groups, a line if not. */
  meter?: "line" | "ticks"
  /** How the progress is written. */
  progress?: "steps" | "percent"
  /** Takes the place of the list once everything is done. */
  finished?: React.ReactNode
}

export function ProgressTracker({
  title,
  steps,
  groups,
  done,
  onToggle,
  meter = groups ? "ticks" : "line",
  progress = "steps",
  finished,
  className,
  ...props
}: ProgressTrackerProps) {
  const id = React.useId()
  const all = groups ? groups.flatMap((group) => group.steps) : (steps ?? [])
  const isDone = (step: TrackerStep) => done.includes(step.id)
  const count = all.filter(isDone).length
  const next = all.find((step) => !isDone(step))
  const percent = Math.round((count / Math.max(1, all.length)) * 100)

  const current = groups?.findIndex((group) => !group.steps.every(isDone)) ?? -1
  const [open, setOpen] = React.useState(current)
  const [last, setLast] = React.useState(current)
  // Follows the work: when a section is finished, the next one opens.
  if (last !== current) {
    setLast(current)
    setOpen(current)
  }

  const list = (items: TrackerStep[]) => (
    <ul className="space-y-0.5">
      {items.map((step) => (
        <Step key={step.id} step={step} on={isDone(step)} next={step === next} onToggle={() => onToggle(step.id)} />
      ))}
    </ul>
  )
  return (
    <section {...props} aria-labelledby={`${id}-title`} className={cn("w-full max-w-sm overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <header className="p-4 pb-3">
        <div className="flex items-baseline justify-between gap-3">
          <h3 id={`${id}-title`} className="min-w-0 truncate font-semibold tracking-[-0.01em]">
            {title}
          </h3>
          <span aria-live="polite" className="shrink-0 text-xs text-muted-foreground tabular-nums">
            {progress === "percent" ? `${percent}%` : `${count} of ${all.length}`}
          </span>
        </div>
        {meter === "ticks" ? (
          <TickProgress value={percent} label={title} tone="success" className="mt-3 h-3" />
        ) : (
          <div role="progressbar" aria-label={title} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="mt-3 h-1.5 overflow-hidden rounded-full bg-foreground/10">
            <div
              className="h-full rounded-full bg-emerald-600 bg-linear-to-b from-white/25 to-white/0 transition-[width] duration-700 ease-[cubic-bezier(0.2,1,0.3,1)] motion-reduce:transition-none dark:bg-emerald-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        )}
      </header>
      {finished && all.length > 0 && !next ? (
        <div className="px-4 pt-1 pb-4">{finished}</div>
      ) : groups ? (
        groups.map((group, i) => {
          const ready = group.steps.filter(isDone).length
          const complete = ready === group.steps.length
          const expanded = i === open
          return (
            <div key={group.title} className="border-t border-border/70">
              <h4>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`${id}-${i}`}
                  onClick={() => setOpen(expanded ? -1 : i)}
                  className="flex h-11 w-full cursor-pointer items-center gap-2.5 px-4 text-left transition-colors hover:bg-foreground/3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                >
                  <ChevronRight
                    aria-hidden
                    className={cn("size-3.5 shrink-0 text-muted-foreground transition-[rotate] duration-200 motion-reduce:transition-none", expanded && "rotate-90")}
                  />
                  <span className={cn("min-w-0 truncate font-medium", complete && "text-muted-foreground")}>{group.title}</span>
                  <span className="ml-auto shrink-0 text-xs text-muted-foreground tabular-nums">
                    {complete ? <CircleCheck aria-label="Done" className="size-4 text-emerald-600 dark:text-emerald-400" /> : `${ready} of ${group.steps.length}`}
                  </span>
                </button>
              </h4>
              <div
                id={`${id}-${i}`}
                inert={!expanded}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.2,1,0.3,1)] motion-reduce:transition-none",
                  expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="px-3.5 pb-2.5">{list(group.steps)}</div>
                </div>
              </div>
            </div>
          )
        })
      ) : (
        <div className="px-3.5 pb-3">{list(all)}</div>
      )}
    </section>
  )
}

function Step({ step, on, next, onToggle }: { step: TrackerStep; on: boolean; next: boolean; onToggle: () => void }) {
  const action = next && step.action
  return (
    <li className="-mx-1.5 flex items-start rounded-lg transition-colors hover:bg-foreground/4">
      <button
        type="button"
        role="checkbox"
        aria-checked={on}
        onClick={onToggle}
        className="flex min-w-0 flex-1 cursor-pointer gap-3 rounded-lg px-2 py-2 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring pointer-coarse:py-2.5"
      >
        <svg
          aria-hidden
          viewBox="0 0 18 18"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            "mt-px size-4.5 shrink-0 rounded-full stroke-white transition-[background-color,scale] duration-300 ease-[cubic-bezier(0.2,1.6,0.4,1)] motion-reduce:transition-none",
            on ? "bg-emerald-600" : "ring-1 ring-foreground/30 ring-inset"
          )}
        >
          <path d="m5.5 9.3 2.4 2.3 4.6-5" className="transition-[stroke-dashoffset] duration-300 [stroke-dasharray:12] motion-reduce:transition-none" strokeDashoffset={on ? 0 : 12} />
        </svg>
        <span className="min-w-0 leading-5">
          <span className={cn("block font-medium decoration-foreground/30 transition-colors duration-300", on && "font-normal text-muted-foreground line-through")}>{step.label}</span>
          {step.detail && !on && <span className="block text-muted-foreground">{step.detail}</span>}
        </span>
        {next && !action && (
          <span className="ml-auto h-5 shrink-0 rounded-md bg-brand-500/10 px-1.5 text-[11px] leading-5 font-medium text-brand-700 dark:text-brand-400">Next</span>
        )}
      </button>
      {action && (
        <SwankButton size="sm" className="mt-1 mr-1" onClick={action.onClick}>
          {action.label}
        </SwankButton>
      )}
    </li>
  )
}
