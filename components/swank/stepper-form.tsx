"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type FormStep = {
  title: string
  description?: string
  content: React.ReactNode
  /** Return a message to keep the person on this step. */
  validate?: () => string | undefined
}

export type StepperFormProps = {
  label: string
  steps: FormStep[]
  onFinish: () => void
  done?: React.ReactNode
  finishLabel?: string
  className?: string
}

export function StepperForm({ label, steps, onFinish, done, finishLabel = "Finish", className }: StepperFormProps) {
  const [at, setAt] = React.useState(0)
  const [error, setError] = React.useState<string>()
  const step = steps[at]
  const body = React.useRef<HTMLDivElement>(null)
  const moved = React.useRef(false)
  // The button that was pressed is gone, so put the keyboard on the first field of the new step.
  React.useEffect(() => {
    if (!moved.current) return
    const field = body.current?.querySelector<HTMLElement>("input:checked, input:not([type=radio]), textarea, select, button")
    ;(field ?? body.current)?.focus({ preventScroll: true })
  }, [at])
  const go = (to: number) => {
    moved.current = true
    setError(undefined)
    setAt(to)
  }
  return (
    <form
      aria-label={label}
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        const problem = step?.validate?.()
        setError(problem)
        if (problem) return
        go(at + 1)
        if (at === steps.length - 1) onFinish()
      }}
      className={cn("w-full rounded-2xl bg-card p-5 text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <ol className="flex items-center">
        {steps.map((item, i) => (
          <li key={item.title} aria-current={i === at ? "step" : undefined} className="flex items-center gap-2 not-last:flex-1">
            <span
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums transition-[background-color,color,box-shadow] duration-300 motion-reduce:transition-none",
                i < at
                  ? "bg-emerald-600 text-white"
                  : i === at
                    ? "bg-primary text-primary-foreground ring-4 ring-foreground/8"
                    : "text-muted-foreground inset-ring inset-ring-foreground/20"
              )}
            >
              {i < at ? <Check aria-label={`${item.title}, done`} className="size-3" strokeWidth={3} /> : i + 1}
            </span>
            {i < steps.length - 1 && (
              <span aria-hidden className="mr-2 h-0.5 flex-1 overflow-hidden rounded-full bg-foreground/8">
                <span className={cn("block h-full rounded-full bg-emerald-600 transition-[width] duration-500 ease-out motion-reduce:transition-none", i < at ? "w-full" : "w-0")} />
              </span>
            )}
          </li>
        ))}
      </ol>
      {step ? (
        <div
          key={at}
          className="mt-6 transition-[opacity,translate] duration-200 starting:translate-x-2 starting:opacity-0 motion-reduce:transition-none"
        >
          <p className="mb-1 text-xs text-muted-foreground tabular-nums">
            Step {at + 1} of {steps.length}
          </p>
          <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{step.title}</h3>
          {step.description && <p className="text-muted-foreground">{step.description}</p>}
          <div ref={body} tabIndex={-1} className="mt-4 outline-none">{step.content}</div>
          {error && (
            <p role="alert" className="mt-2 text-xs text-red-700 dark:text-red-400">
              {error}
            </p>
          )}
          <div className="mt-5 flex justify-between">
            <SwankButton
              variant="ghost"
              className={cn("-ml-3", at === 0 && "invisible")}
              onClick={() => go(at - 1)}
            >
              Back
            </SwankButton>
            <SwankButton type="submit" variant="primary">
              {at === steps.length - 1 ? finishLabel : "Continue"}
            </SwankButton>
          </div>
        </div>
      ) : (
        <div
          role="status"
          className="mt-6 mb-2 text-center transition-[opacity,scale] duration-400 ease-[cubic-bezier(0.2,1.3,0.4,1)] starting:scale-95 starting:opacity-0 motion-reduce:transition-none"
        >
          <span aria-hidden className="mx-auto mb-3 flex size-10 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-400">
            <Check className="size-5" strokeWidth={2.5} />
          </span>
          {done ?? "All done."}
        </div>
      )}
    </form>
  )
}
