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
  return (
    <form
      aria-label={label}
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        const problem = step?.validate?.()
        setError(problem)
        if (problem) return
        setAt(at + 1)
        if (at === steps.length - 1) onFinish()
      }}
      className={cn("w-full rounded-2xl bg-card p-5 text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <ol className="flex items-center">
        {steps.map((item, i) => (
          <li key={item.title} aria-current={i === at ? "step" : undefined} className="flex items-center gap-2 not-last:flex-1">
            <span
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums transition-colors",
                i < at ? "bg-emerald-600 text-white" : i === at ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              )}
            >
              {i < at ? <Check aria-label={`${item.title}, done`} className="size-3" strokeWidth={3} /> : i + 1}
            </span>
            {i < steps.length - 1 && (
              <span aria-hidden className="mr-2 h-px flex-1 bg-border">
                <span className={cn("block h-px bg-emerald-600 transition-[width] duration-300", i < at ? "w-full" : "w-0")} />
              </span>
            )}
          </li>
        ))}
      </ol>
      {step ? (
        <div
          key={at}
          className="mt-5 transition-[opacity,translate] duration-200 starting:translate-x-2 starting:opacity-0 motion-reduce:transition-none"
        >
          <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{step.title}</h3>
          {step.description && <p className="text-muted-foreground">{step.description}</p>}
          <div className="mt-4">{step.content}</div>
          {error && (
            <p role="alert" className="mt-2 text-xs text-red-700 dark:text-red-400">
              {error}
            </p>
          )}
          <div className="mt-5 flex justify-between">
            <SwankButton
              variant="ghost"
              disabled={at === 0}
              onClick={() => {
                setAt(at - 1)
                setError(undefined)
              }}
            >
              Back
            </SwankButton>
            <SwankButton type="submit" variant="primary">
              {at === steps.length - 1 ? finishLabel : "Continue"}
            </SwankButton>
          </div>
        </div>
      ) : (
        <div role="status" className="mt-6 mb-2 text-center">
          {done ?? "All done."}
        </div>
      )}
    </form>
  )
}
