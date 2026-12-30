"use client"

import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { StatusPill } from "@/components/swank/status-pill"
import { cn } from "@/lib/utils"

export type Choice = {
  value: string
  label: string
  description?: string
  /** Marks the option the agent would pick. */
  recommended?: boolean
}

export type ChoiceCardProps = {
  question: string
  choices: Choice[]
  /** An answer typed by hand arrives with the value "other". */
  onSubmit: (choice: Choice) => void
  /** Adds a last row for an answer in your own words. */
  allowOther?: boolean
  otherPlaceholder?: string
  /** Shows a button to answer later. */
  onSkip?: () => void
  className?: string
}

const other = "other"

/** A question an agent asks mid-task. Number keys pick an option while the card has focus. */
export function ChoiceCard({ question, choices, onSubmit, allowOther = false, otherPlaceholder = "Something else", onSkip, className }: ChoiceCardProps) {
  const name = React.useId()
  const input = React.useRef<HTMLInputElement>(null)
  const [value, setValue] = React.useState<string>()
  const [text, setText] = React.useState("")
  const [sent, setSent] = React.useState(false)
  const picked =
    value === other && allowOther ? (text.trim() ? { value: other, label: text.trim() } : undefined) : choices.find((choice) => choice.value === value)
  const count = choices.length + (allowOther ? 1 : 0)
  const badge = (number: number, on: boolean) => (
    <span
      aria-hidden
      className={cn(
        "flex size-5 shrink-0 items-center justify-center rounded-md text-[11px] font-medium tabular-nums transition-colors",
        on ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
      )}
    >
      {number}
    </span>
  )
  return (
    <form
      className={className}
      onSubmit={(event) => {
        event.preventDefault()
        if (!picked || sent) return
        setSent(true)
        onSubmit(picked)
      }}
      onKeyDown={(event) => {
        if (sent || event.target === input.current || event.metaKey || event.ctrlKey || event.altKey) return
        const index = Number(event.key) - 1
        if (choices[index]) setValue(choices[index].value)
        else if (allowOther && index === choices.length) {
          event.preventDefault()
          input.current?.focus()
        }
      }}
    >
      <fieldset disabled={sent} className="overflow-hidden rounded-2xl bg-card shadow-md ring-1 ring-border/70 dark:shadow-none">
        <legend className="float-left w-full px-4 pt-3.5 pb-2 text-sm font-medium tracking-[-0.01em]">{question}</legend>
        <div className="clear-both px-1.5">
          {choices.map((choice, i) => (
            <label
              key={choice.value}
              className="flex cursor-pointer gap-3 rounded-[10px] px-2.5 py-2 transition-colors hover:bg-muted/60 has-checked:bg-muted has-disabled:cursor-default has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-inset"
            >
              <input
                type="radio"
                name={name}
                value={choice.value}
                checked={choice.value === value}
                onChange={() => setValue(choice.value)}
                className="sr-only"
              />
              {badge(i + 1, choice.value === value)}
              <span className="min-w-0 flex-1 text-[13px] leading-5">
                <span className="block font-medium">{choice.label}</span>
                {choice.description && <span className="block text-muted-foreground">{choice.description}</span>}
              </span>
              {choice.recommended && (
                <StatusPill appearance="tint" tone="info">
                  Recommended
                </StatusPill>
              )}
            </label>
          ))}
          {allowOther && (
            <label className={cn("flex items-center gap-3 rounded-[10px] px-2.5 py-2 transition-colors", value === other && "bg-muted")}>
              {badge(count, value === other)}
              <input
                ref={input}
                value={text}
                aria-label="Answer in your own words"
                placeholder={otherPlaceholder}
                onFocus={() => setValue(other)}
                onChange={(event) => setText(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-[13px] leading-5 outline-none placeholder:text-muted-foreground"
              />
            </label>
          )}
        </div>
        <div className="flex items-center gap-1.5 px-4 pt-2 pb-3 text-xs text-muted-foreground">
          <span role="status" className="mr-auto">
            {sent ? "Answer sent" : `Press 1 to ${count} to pick`}
          </span>
          {onSkip && !sent && (
            <SwankButton size="sm" variant="ghost" onClick={onSkip}>
              Later
            </SwankButton>
          )}
          <SwankButton type="submit" size="sm" variant="primary" disabled={!picked || sent}>
            Continue
          </SwankButton>
        </div>
      </fieldset>
    </form>
  )
}
