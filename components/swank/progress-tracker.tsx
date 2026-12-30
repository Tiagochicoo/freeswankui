"use client"

import { cn } from "@/lib/utils"

export type TrackerStep = { id: string; label: string; detail?: string }

export function ProgressTracker({
  title,
  steps,
  done,
  onToggle,
  className,
}: {
  title: string
  steps: TrackerStep[]
  /** Ids of the finished steps. */ done: string[]
  onToggle: (id: string) => void
  className?: string
}) {
  const count = steps.filter((step) => done.includes(step.id)).length
  const next = steps.find((step) => !done.includes(step.id))
  const percent = Math.round((count / Math.max(1, steps.length)) * 100)
  return (
    <section className={cn("w-full max-w-sm rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-medium">{title}</h3>
        <span className="text-muted-foreground tabular-nums">
          {count} of {steps.length}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={title}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-foreground/10"
      >
        <div className="h-full rounded-full bg-emerald-600 transition-[width] duration-700 ease-[cubic-bezier(0.2,1,0.3,1)] motion-reduce:transition-none dark:bg-emerald-500" style={{ width: `${percent}%` }} />
      </div>
      <ul className="mt-3 space-y-0.5">
        {steps.map((step) => {
          const on = done.includes(step.id)
          return (
            <li key={step.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => onToggle(step.id)}
                className="-mx-2 flex w-[calc(100%+1rem)] cursor-pointer gap-3 rounded-lg px-2 py-2 text-left transition-colors outline-none hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg
                  aria-hidden
                  viewBox="0 0 18 18"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={cn(
                    "mt-px size-4.5 shrink-0 rounded-full stroke-white transition-[background-color,scale] duration-300 ease-[cubic-bezier(0.2,1.6,0.4,1)]",
                    on ? "bg-emerald-600" : "ring-1 ring-foreground/25 ring-inset"
                  )}
                >
                  <path
                    d="m5.5 9.3 2.4 2.3 4.6-5"
                    className="transition-[stroke-dashoffset] duration-300 [stroke-dasharray:12]"
                    strokeDashoffset={on ? 0 : 12}
                  />
                </svg>
                <span>
                  <span className={cn("block font-medium decoration-foreground/30 transition-colors duration-300", on && "font-normal text-muted-foreground line-through")}>{step.label}</span>
                  {step.detail && !on && <span className="block text-muted-foreground">{step.detail}</span>}
                </span>
                {step === next && (
                  <span className="ml-auto h-5 shrink-0 rounded-md bg-blue-500/10 px-1.5 text-[11px] leading-5 font-medium text-blue-700 dark:text-blue-400">Next</span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
