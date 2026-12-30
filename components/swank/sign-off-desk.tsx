"use client"

import * as React from "react"
import { Check, CornerUpLeft, TriangleAlert, Undo2 } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type ReviewItem = {
  id: string
  agent: string
  title: string
  kind: string
  body: React.ReactNode
  /** Things the agent wants you to know. */ flags?: string[]
}

export function SignOffDesk({
  items,
  onReview,
  className,
}: {
  items: ReviewItem[]
  onReview?: (id: string, approved: boolean, note: string) => void
  className?: string
}) {
  const [done, setDone] = React.useState<Record<string, boolean>>({})
  const [picked, setPicked] = React.useState(items[0]?.id)
  const [note, setNote] = React.useState("")
  const item = items.find((other) => other.id === picked)
  const left = items.filter((other) => !(other.id in done))
  const review = (approved: boolean) => {
    if (!item) return
    onReview?.(item.id, approved, note)
    setDone({ ...done, [item.id]: approved })
    setNote("")
    const next = left.find((other) => other.id !== item.id)
    if (next) setPicked(next.id)
  }
  const move = (event: React.KeyboardEvent, i: number) => {
    const by = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    const next = by && items[i + by]
    if (next) {
      event.preventDefault()
      setPicked(next.id)
      ;(event.currentTarget.parentElement!.children[i + by] as HTMLElement).focus()
    }
  }
  return (
    <section
      aria-label="Reviews"
      className={cn(
        "grid w-full grid-cols-[minmax(0,1fr)] overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70 sm:h-96 sm:grid-cols-[250px_minmax(0,1fr)]",
        className
      )}
    >
      <div className="flex min-h-0 flex-col border-border/70 bg-muted/30 max-sm:border-b sm:border-r">
        <p className="flex justify-between px-4 pt-4 pb-2 font-semibold">
          To review<span className="font-normal text-muted-foreground tabular-nums">{left.length}</span>
        </p>
        <div role="listbox" aria-label="Waiting work" className="min-h-0 flex-1 space-y-0.5 overflow-y-auto p-2">
          {items.map((other, i) => (
            <button
              key={other.id}
              type="button"
              role="option"
              aria-selected={picked === other.id}
              tabIndex={picked === other.id ? 0 : -1}
              onClick={() => setPicked(other.id)}
              onKeyDown={(event) => move(event, i)}
              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left outline-none hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring aria-selected:bg-card aria-selected:shadow-xs aria-selected:ring-1 aria-selected:ring-border/70"
            >
              <AgentMark name={other.agent} />
              <span className={cn("min-w-0 flex-1", other.id in done && "opacity-70")}>
                <span className="block truncate font-medium">{other.title}</span>
                <span className="block truncate text-xs text-muted-foreground">{other.kind}</span>
              </span>
              {other.id in done ? (
                done[other.id] ? (
                  <Check aria-label="Approved" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <CornerUpLeft aria-label="Sent back" className="size-3.5 text-amber-700 dark:text-amber-400" />
                )
              ) : (
                <span aria-hidden className="size-1.5 rounded-full bg-brand-600 dark:bg-brand-500" />
              )}
            </button>
          ))}
        </div>
      </div>
      {item && (
        <div className="flex min-h-0 flex-col">
          <div key={item.id} className="min-h-0 flex-1 overflow-y-auto p-5 transition-opacity duration-200 starting:opacity-0">
            <h3 className="text-sm font-semibold">{item.title}</h3>
            <p className="mt-0.5 text-muted-foreground">
              {item.kind} by {item.agent}
            </p>
            <div className="mt-4 leading-5">{item.body}</div>
            {item.flags?.map((flag) => (
              <p key={flag} className="mt-3 flex items-center gap-2 rounded-xl bg-amber-500/10 px-3 py-2 text-amber-900 dark:text-amber-200">
                <TriangleAlert aria-hidden className="size-3.5 shrink-0" />
                {flag}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border/70 p-3">
            {item.id in done ? (
              <>
                <span className="flex-1 px-1 text-muted-foreground">{done[item.id] ? "Approved" : "Sent back"}</span>
                <SwankButton
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    const rest = { ...done }
                    delete rest[item.id]
                    setDone(rest)
                  }}
                >
                  <Undo2 />
                  Undo
                </SwankButton>
              </>
            ) : (
              <>
                <input
                  aria-label="Note"
                  placeholder="Add a note"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  className="h-8 min-w-0 flex-1 rounded-lg bg-background max-sm:h-9 max-sm:basis-full max-sm:text-base px-2.5 ring-1 ring-border outline-none focus:ring-2 focus:ring-ring dark:bg-input/30"
                />
                <SwankButton onClick={() => review(false)}>Send back</SwankButton>
                <SwankButton variant="primary" onClick={() => review(true)}>
                  Approve
                </SwankButton>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
