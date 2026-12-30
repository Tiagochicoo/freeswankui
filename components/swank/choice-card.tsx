"use client"

import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type Choice = { value: string; label: string; description?: string }

export type ChoiceCardProps = {
  question: string
  choices: Choice[]
  onSubmit: (choice: Choice) => void
  className?: string
}

/** A question an agent asks mid-task. Number keys pick an option while the card has focus. */
export function ChoiceCard({ question, choices, onSubmit, className }: ChoiceCardProps) {
  const name = React.useId()
  const [value, setValue] = React.useState<string>()
  const [sent, setSent] = React.useState(false)
  const picked = choices.find((choice) => choice.value === value)
  return (
    <form
      className={className}
      onSubmit={(event) => {
        event.preventDefault()
        if (!picked) return
        setSent(true)
        onSubmit(picked)
      }}
      onKeyDown={(event) => {
        const choice = choices[Number(event.key) - 1]
        if (choice && !sent) setValue(choice.value)
      }}
    >
      <fieldset disabled={sent}>
        <legend className="mb-2.5 text-[15px] font-semibold tracking-[-0.01em]">{question}</legend>
        <div className="overflow-hidden rounded-xl bg-card ring-1 ring-border/70">
          {choices.map((choice, i) => (
            <label
              key={choice.value}
              className="flex cursor-pointer gap-3 border-b border-border/70 px-3.5 py-2.5 transition-colors hover:bg-muted/50 has-checked:bg-muted has-disabled:cursor-default has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-inset"
            >
              <input
                type="radio"
                name={name}
                value={choice.value}
                checked={choice.value === value}
                onChange={() => setValue(choice.value)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-md text-[11px] tabular-nums ring-1 ring-border",
                  choice.value === value ? "bg-primary text-primary-foreground ring-primary" : "text-muted-foreground"
                )}
              >
                {i + 1}
              </span>
              <span className="min-w-0 text-[13px] leading-5">
                <span className="block font-medium">{choice.label}</span>
                {choice.description && <span className="block text-muted-foreground">{choice.description}</span>}
              </span>
            </label>
          ))}
          <div className="flex items-center justify-between px-3.5 py-2 text-xs text-muted-foreground">
            <span>{sent ? "Answer sent" : `Press 1 to ${choices.length} to pick`}</span>
            <SwankButton type="submit" size="sm" variant="primary" disabled={!picked || sent}>
              Continue
            </SwankButton>
          </div>
        </div>
      </fieldset>
    </form>
  )
}
