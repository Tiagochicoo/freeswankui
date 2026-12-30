"use client"

import * as React from "react"
import { Check, Clock, Lightbulb, X } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { Card } from "@/components/swank/card"
import { Collapse } from "@/components/swank/collapse"

export type HumanTakeoverProps = {
  agent: string
  customer: string
  reason: string
  summary: string
  tried: { text: string; worked?: boolean }[]
  next: string
  onAnswer?: (take: boolean) => void
  className?: string
}

export function HumanTakeover({ agent, customer, reason, summary, tried, next, onAnswer, className }: HumanTakeoverProps) {
  const [answer, setAnswer] = React.useState<boolean>()
  const reply = (take: boolean | undefined) => {
    setAnswer(take)
    if (take !== undefined) onAnswer?.(take)
  }
  return (
    <Card className={className}>
      <div className="flex items-center gap-3">
        <span className="flex items-center">
          <AgentMark tile name={agent} working={answer === undefined} />
          <SwankAvatar name={customer} className="-ml-1.5 size-7 ring-2 ring-card" />
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold">{agent} needs a person</p>
          <p className="truncate text-muted-foreground">
            {customer}, {reason}
          </p>
        </div>
      </div>
      <Collapse open={answer === undefined}>
        <p className="pt-4 leading-5">{summary}</p>
        <ul className="mt-3 space-y-1.5">
          {tried.map((item) => (
            <li key={item.text} className="flex items-center gap-2 text-muted-foreground">
              {item.worked ? (
                <Check aria-label="Worked" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <X aria-label="Did not work" className="size-3.5 text-red-600 dark:text-red-400" />
              )}
              {item.text}
            </li>
          ))}
        </ul>
        <p className="mt-4 flex gap-2.5 rounded-xl bg-brand-500/8 p-3 leading-5">
          <Lightbulb aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600 dark:text-brand-400" />
          {next}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <SwankButton onClick={() => reply(false)}>Not now</SwankButton>
          <SwankButton variant="primary" onClick={() => reply(true)}>
            Take over
          </SwankButton>
        </div>
      </Collapse>
      <Collapse open={answer !== undefined}>
        <p className="flex items-center gap-2 pt-4">
          {answer ? (
            <>
              <Check aria-hidden className="size-4 text-emerald-600 dark:text-emerald-400" />
              You are in the conversation now
            </>
          ) : (
            <>
              <Clock aria-hidden className="size-4 text-muted-foreground" />
              {agent} is asking someone else
            </>
          )}
          <button
            type="button"
            onClick={() => reply(undefined)}
            className="ml-auto rounded-sm text-muted-foreground underline-offset-3 outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring"
          >
            Undo
          </button>
        </p>
      </Collapse>
    </Card>
  )
}
