"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { AvatarStack } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type PollOption = { id: string; label: string; votes: number; /** Who picked it, for the faces. */ people?: string[] }

export type QuickPollProps = {
  question: string
  /** The votes of everyone else. Your own vote is added for you. */
  options: PollOption[]
  /** The id you voted for. */
  value?: string
  onValueChange: (value?: string) => void
  /** Ends the vote, so the result shows and nobody can change it. */
  closed?: boolean
  /** When it ends, such as "Ends on Friday". */
  ends?: string
  className?: string
}

export function QuickPoll({ question, options, value, onValueChange, closed, ends, className }: QuickPollProps) {
  const name = React.useId()
  const shown = closed || value !== undefined
  const votes = (option: PollOption) => option.votes + Number(option.id === value)
  const total = options.reduce((sum, option) => sum + votes(option), 0)
  const most = Math.max(...options.map(votes))
  // Whole percents that add up to 100: what is left over goes to the largest remainders.
  const exact = options.map((option) => (total ? (votes(option) / total) * 100 : 0))
  const percents = exact.map(Math.floor)
  const spare = total ? 100 - percents.reduce((a, b) => a + b, 0) : 0
  for (const { i } of exact
    .map((part, i) => ({ i, rest: part % 1 }))
    .sort((a, b) => b.rest - a.rest)
    .slice(0, spare))
    percents[i]++
  return (
    <fieldset className={cn("w-full min-w-0 rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <legend className="sr-only">{question}</legend>
      <p aria-hidden className="text-base leading-5.5 font-semibold tracking-[-0.015em] text-balance">
        {question}
      </p>
      <div className="mt-3.5 space-y-2">
        {options.map((option, i) => {
          const mine = option.id === value
          const wins = shown && votes(option) === most && total > 0
          return (
            <label
              key={option.id}
              className={cn(
                "relative isolate flex min-h-11 items-center gap-2.5 overflow-hidden rounded-xl px-3 py-2 ring-1 ring-border transition-[box-shadow,background-color] duration-200 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
                !closed && "cursor-pointer hover:ring-foreground/25",
                !shown && "hover:bg-muted/50",
                mine && "ring-2 ring-brand-500 hover:ring-brand-500"
              )}
            >
              <input
                type="radio"
                name={name}
                disabled={closed}
                checked={mine}
                onChange={() => onValueChange(option.id)}
                aria-label={shown ? `${option.label}, ${percents[i]}%, ${votes(option)} ${votes(option) === 1 ? "vote" : "votes"}` : option.label}
                className="sr-only"
              />
              <span
                aria-hidden
                className={cn(
                  "absolute inset-y-0 left-0 -z-10 transition-[width] duration-700 ease-[cubic-bezier(0.2,0.9,0.3,1)] motion-reduce:transition-none",
                  wins ? "bg-brand-500/18" : "bg-foreground/6"
                )}
                style={{ width: shown ? `${percents[i]}%` : 0 }}
              />
              <span
                aria-hidden
                className={cn(
                  "flex size-4.5 shrink-0 items-center justify-center rounded-full transition-colors",
                  mine ? "bg-brand-600 text-white dark:bg-brand-500" : closed ? "hidden" : "bg-card ring-1 ring-foreground/25 ring-inset"
                )}
              >
                {mine && <Check strokeWidth={3} className="size-3" />}
              </span>
              <span className={cn("min-w-0 flex-1 text-sm", wins && "font-semibold")}>{option.label}</span>
              {shown && option.people && option.people.length > 0 && <AvatarStack names={option.people} max={3} size="size-5" />}
              <span
                aria-hidden
                className={cn(
                  "w-9 text-right text-sm tabular-nums transition-opacity duration-300",
                  wins ? "font-semibold" : "text-muted-foreground",
                  shown ? "opacity-100" : "w-0 opacity-0"
                )}
              >
                {shown && `${percents[i]}%`}
              </span>
            </label>
          )
        })}
      </div>
      <div className="mt-3 flex min-h-7 items-center justify-between gap-3 text-xs text-muted-foreground">
        <p role="status" className="tabular-nums">
          {total} {total === 1 ? "vote" : "votes"}
          {closed ? ", closed" : ends ? `. ${ends}` : ""}
        </p>
        {value !== undefined && !closed && (
          <SwankButton size="sm" variant="ghost" className="-mr-2" onClick={() => onValueChange(undefined)}>
            Take back my vote
          </SwankButton>
        )}
      </div>
    </fieldset>
  )
}
