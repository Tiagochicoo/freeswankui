"use client"

import * as React from "react"
import { Check, CornerDownRight } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankButton } from "@/components/swank/button"
import { Card } from "@/components/swank/card"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type SteeringNote = { id: string; text: string; taken?: boolean }

export function AgentSteering({
  agent,
  steps,
  at,
  notes,
  onNote,
  onInterrupt,
  className,
}: {
  agent: string
  steps: string[]
  at: number
  notes: SteeringNote[]
  onNote: (text: string) => void
  onInterrupt: (text: string) => void
  className?: string
}) {
  const [text, setText] = React.useState("")
  const send = (now: boolean) => {
    if (!text.trim()) return
    if (now) onInterrupt(text.trim())
    else onNote(text.trim())
    setText("")
  }
  return (
    <Card
      className={className}
      title={
        <span className="flex items-center gap-2">
          <AgentMark name={agent} working={at < steps.length} />
          {agent}
        </span>
      }
      action={
        <span className="text-xs text-muted-foreground tabular-nums">
          Step {Math.min(at + 1, steps.length)} of {steps.length}
        </span>
      }
    >
      <ol className="space-y-2">
        {steps.map((step, i) => (
          <li key={`${step}${i}`} className={cn("flex items-center gap-2.5", i > at && "text-muted-foreground")}>
            {i < at ? (
              <Check aria-label="Done" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : i === at ? (
              <Spinner className="size-3.5 text-blue-600 dark:text-blue-400" />
            ) : (
              <span aria-hidden className="mx-1 size-1.5 rounded-full bg-foreground/25" />
            )}
            {i === at ? <ShimmerText>{step}</ShimmerText> : step}
          </li>
        ))}
      </ol>
      {notes.length > 0 && (
        <ul className="mt-3 space-y-1.5 border-t border-border/70 pt-3">
          {notes.map((note) => (
            <li
              key={note.id}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2.5 py-1.5 transition-[background-color,translate] duration-500",
                note.taken ? "bg-emerald-500/10" : "bg-muted/60"
              )}
            >
              <CornerDownRight aria-hidden className="size-3.5 text-muted-foreground" />
              <span className="min-w-0 flex-1 truncate">{note.text}</span>
              <span className="text-xs text-muted-foreground">{note.taken ? "Picked up" : "Next step"}</span>
            </li>
          ))}
        </ul>
      )}
      <form
        className="mt-4"
        onSubmit={(event) => {
          event.preventDefault()
          send(false)
        }}
      >
        <input
          aria-label="Note for the agent"
          placeholder="Tell it something"
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="h-9 w-full rounded-xl bg-background px-3 ring-1 ring-border outline-none focus:ring-2 focus:ring-ring dark:bg-input/30"
        />
        <div className="mt-2 flex justify-end gap-2">
          <SwankButton size="sm" disabled={!text.trim()} onClick={() => send(true)}>
            Stop and change
          </SwankButton>
          <SwankButton size="sm" type="submit" variant="primary" disabled={!text.trim()}>
            Add to next step
          </SwankButton>
        </div>
      </form>
    </Card>
  )
}
