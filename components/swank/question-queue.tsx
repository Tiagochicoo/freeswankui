"use client"

import * as React from "react"
import { ArrowUp, Check, CircleAlert } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { IconButton } from "@/components/swank/icon-button"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type QueuedQuestion = {
  id: string
  ask: string
  state: "waiting" | "working" | "done" | "stuck"
  /** Shown when the row is opened. */
  answer?: React.ReactNode
  /** How many pages the answer is based on. */
  sources?: number
  /** What it is doing right now, or why it is stuck. */
  note?: string
}

export type QuestionQueueProps = {
  questions: QueuedQuestion[]
  title?: string
  /** Adds a field for one more question. */
  onAdd?: (ask: string) => void
  /** Adds a button to questions that are stuck. */
  onRetry?: (id: string) => void
  className?: string
}

export function QuestionQueue({ questions, title = "Open questions", onAdd, onRetry, className }: QuestionQueueProps) {
  const [open, setOpen] = React.useState<string | undefined>(questions.find((one) => one.state === "done")?.id)
  const [text, setText] = React.useState("")
  const done = questions.filter((one) => one.state === "done").length
  return (
    <section aria-label={title} className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-center justify-between gap-3 px-4 pt-3.5 pb-3">
        <h3 className="text-sm font-semibold tracking-[-0.01em]">{title}</h3>
        <p role="status" className="text-muted-foreground tabular-nums">
          {done} of {questions.length} answered
        </p>
      </div>
      <div aria-hidden className="h-0.5 bg-foreground/7">
        <div
          className="h-full rounded-r-full bg-brand-500 transition-[width] duration-600 ease-out motion-reduce:transition-none"
          style={{ width: `${questions.length ? (done / questions.length) * 100 : 0}%` }}
        />
      </div>
      <ul className="divide-y divide-border/70">
        {questions.map((one) => {
          const can = one.state === "done" && one.answer !== undefined
          const row = (
            <>
              <span
                className={cn(
                  "min-w-0 flex-1 text-sm leading-5 text-pretty",
                  one.state === "waiting" && "text-muted-foreground",
                  one.state !== "waiting" && "font-medium"
                )}
              >
                {one.ask}
                {one.note && one.state !== "done" && one.state !== "waiting" && (
                  <span className={cn("mt-0.5 block text-[13px] font-normal", one.state === "stuck" ? tones.red.text : "text-muted-foreground")}>
                    {one.state === "working" ? <ShimmerText>{one.note}</ShimmerText> : one.note}
                  </span>
                )}
              </span>
              <span className="flex h-5 shrink-0 items-center">
                {one.state === "done" ? (
                  <Check
                    aria-label="Answered"
                    strokeWidth={2.5}
                    className="size-4 text-emerald-600 transition-[scale,opacity] duration-400 ease-[cubic-bezier(0.2,1.7,0.4,1)] motion-reduce:transition-none dark:text-emerald-400 starting:scale-30 starting:opacity-0"
                  />
                ) : one.state === "working" ? (
                  <Spinner className="size-4" />
                ) : one.state === "waiting" ? (
                  <span role="img" aria-label="Waiting" className="m-[5px] size-1.5 rounded-full bg-foreground/25" />
                ) : onRetry ? (
                  <SwankButton size="sm" onClick={() => onRetry(one.id)}>
                    Try again
                  </SwankButton>
                ) : (
                  <CircleAlert aria-label="Stuck" className={cn("size-4", tones.red.text)} />
                )}
              </span>
            </>
          )
          return (
            <li
              key={one.id}
              className="transition-[opacity,translate] duration-300 starting:-translate-y-1 starting:opacity-0 motion-reduce:transition-none"
            >
              {can ? (
                <button
                  type="button"
                  aria-expanded={open === one.id}
                  onClick={() => setOpen(open === one.id ? undefined : one.id)}
                  className="flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left outline-none transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                >
                  {row}
                </button>
              ) : (
                <div className="flex items-start gap-3 px-4 py-3">{row}</div>
              )}
              {can && (
                <Collapse open={open === one.id}>
                  <div className="pr-11 pb-3.5 pl-4 leading-5.5 text-pretty text-muted-foreground">
                    {one.answer}
                    {one.sources !== undefined && (
                      <p className="mt-1.5 text-xs text-foreground/60">
                        Based on {one.sources} {one.sources === 1 ? "page" : "pages"}
                      </p>
                    )}
                  </div>
                </Collapse>
              )}
            </li>
          )
        })}
      </ul>
      {onAdd && (
        <form
          className="flex items-center gap-2 border-t border-border/70 py-1.5 pr-2 pl-4"
          onSubmit={(event) => {
            event.preventDefault()
            if (!text.trim()) return
            onAdd(text.trim())
            setText("")
          }}
        >
          <input
            aria-label="Add a question"
            placeholder="Add a question"
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="h-9 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground pointer-coarse:text-base"
          />
          <IconButton small type="submit" label="Add question" disabled={!text.trim()} variant={text.trim() ? "primary" : "ghost"}>
            <ArrowUp />
          </IconButton>
        </form>
      )}
    </section>
  )
}
