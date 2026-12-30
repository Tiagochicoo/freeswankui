"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type Decision = { id: string; question: string; from: string; detail?: string; answers: [string, string] }

export function DecisionInbox({
  decisions,
  onDecide,
  onUndo,
  empty = "Nothing needs you right now",
  className,
}: {
  decisions: Decision[]
  onDecide: (id: string, answer: string) => void
  /** Called when someone takes an answer back. */ onUndo?: (id: string) => void
  /** Shown when there is nothing to decide. */ empty?: React.ReactNode
  className?: string
}) {
  const [answered, setAnswered] = React.useState<Record<string, string>>({})
  const open = decisions.filter((decision) => !answered[decision.id]).length
  return (
    <section className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <header className="flex items-center gap-2 p-4">
        <h3 className="font-medium">Waiting on you</h3>
        <Badge tone={open ? "amber" : "green"}>{open || "All done"}</Badge>
      </header>
      {!decisions.length && <p className="border-t border-border/70 px-4 py-8 text-center text-muted-foreground">{empty}</p>}
      <ul>
        {decisions.map((decision) => {
          const answer = answered[decision.id]
          return (
            <li key={decision.id} className="border-t border-border/70 px-4 py-3">
              {answer ? (
                <p role="status" className="flex items-center gap-2 text-muted-foreground">
                  <Check aria-hidden className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="min-w-0 flex-1 truncate">{decision.question}</span>
                  <span className="font-medium text-foreground">{answer}</span>
                  <button
                    type="button"
                    aria-label={`Undo: ${decision.question}`}
                    onClick={() => {
                      setAnswered({ ...answered, [decision.id]: "" })
                      onUndo?.(decision.id)
                    }}
                    className="rounded px-1 py-0.5 text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Undo
                  </button>
                </p>
              ) : (
                <>
                  <p className="font-medium">{decision.question}</p>
                  <p className="text-muted-foreground">
                    {decision.from}
                    {decision.detail && `. ${decision.detail}`}
                  </p>
                  <div className="mt-2.5 flex gap-2">
                    {decision.answers.map((label, i) => (
                      <SwankButton
                        key={label}
                        size="sm"
                        variant={i ? "outline" : "primary"}
                        onClick={() => {
                          setAnswered({ ...answered, [decision.id]: label })
                          onDecide(decision.id, label)
                        }}
                      >
                        {label}
                      </SwankButton>
                    ))}
                  </div>
                </>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
