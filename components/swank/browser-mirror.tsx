"use client"

import * as React from "react"
import { Check, Lock, MousePointer2 } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankButton } from "@/components/swank/button"
import { useSteps } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type ComputerStep = { label: string; /** Which field of the form it acts on. */ field: number; type?: string }
export type BrowserMirrorProps = {
  agent: string
  address: string
  title: string
  fields: string[]
  steps: ComputerStep[]
  button?: string
  /** Milliseconds per step. */ speed?: number
  /** Steps already done when it first shows. */ startAt?: number
  className?: string
}

export function BrowserMirror({ agent, address, title, fields, steps, button = "Submit", speed = 1900, startAt = 0, className }: BrowserMirrorProps) {
  const [mine, setMine] = React.useState(false)
  const [step, restart] = useSteps(steps.length, speed, !mine, startAt)
  const [typed, setTyped] = React.useState<Record<number, string>>({})
  const done = step >= steps.length
  const now = steps[Math.min(step, steps.length - 1)]
  const value = (i: number) =>
    typed[i] ?? steps.slice(0, step).findLast((item) => item.field === i && item.type)?.type ?? ""
  return (
    <section
      aria-label={`${agent} at work`}
      className={cn(
        "w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-sm ring-1 ring-border/70",
        mine && "shadow-[0_0_0_4px_--alpha(var(--color-blue-500)/15%)] ring-2 ring-blue-500",
        className
      )}
    >
      <div className="flex h-10 items-center gap-3 border-b border-border/70 bg-muted/40 px-3.5">
        <span aria-hidden className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2.5 rounded-full bg-foreground/15" />
          ))}
        </span>
        <span className="mx-auto flex h-6 w-full max-w-xs items-center justify-center gap-1.5 rounded-md bg-background text-xs text-muted-foreground ring-1 ring-border/60">
          <Lock aria-hidden className="size-3" />
          {address}
        </span>
        <span className="w-10" />
      </div>
      <div className="relative bg-background px-6 py-5">
        <div className="mx-auto max-w-sm">
          <h3 className="mb-3 text-base font-semibold">{title}</h3>
          <div className="space-y-3">
            {fields.map((field, i) => (
              <label key={field} className="block">
                <span className="mb-1 block text-xs text-muted-foreground">{field}</span>
                <input
                  readOnly={!mine}
                  tabIndex={mine ? 0 : -1}
                  value={value(i)}
                  onChange={(event) => setTyped({ ...typed, [i]: event.target.value })}
                  className={cn(
                    "h-9 w-full rounded-lg bg-card px-3 ring-1 ring-border transition-shadow outline-none",
                    mine ? "focus:ring-2 focus:ring-ring" : !done && now.field === i && "shadow-[0_0_0_4px_--alpha(var(--color-blue-500)/15%)] ring-2 ring-blue-500"
                  )}
                />
              </label>
            ))}
          </div>
          <div
            className={cn(
              "mt-4 flex h-9 items-center justify-center rounded-lg font-medium text-white shadow-sm inset-shadow-[0_1px_0_rgb(255_255_255/0.16)] transition-colors duration-300",
              done ? "bg-emerald-700" : "bg-zinc-900 dark:bg-zinc-700"
            )}
          >
            {done ? (
              <>
                <Check aria-hidden className="mr-1.5 size-4" />
                Sent
              </>
            ) : (
              button
            )}
          </div>
          {!mine && !done && (
            <span
              aria-hidden
              className="pointer-events-none absolute left-1/2 transition-[top] duration-700 ease-[cubic-bezier(.5,0,.2,1)] motion-reduce:transition-none"
              style={{ top: 78 + now.field * 68 + (now.field >= fields.length ? -8 : 0) }}
            >
              <MousePointer2 className="size-5 fill-blue-600 stroke-white drop-shadow" />
              <span className="ml-3.5 block w-fit rounded-md bg-blue-600 px-1.5 py-0.5 text-[11px] font-medium text-white">{agent}</span>
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2.5 border-t border-border/70 px-4 py-2.5">
        <AgentMark name={agent} working={!mine && !done} />
        <span role="status" className="min-w-0 flex-1 truncate">
          {mine ? "You are in control" : done ? "Finished" : <ShimmerText>{now.label}</ShimmerText>}
        </span>
        <span className="text-xs text-muted-foreground tabular-nums">
          {Math.min(step + 1, steps.length)} / {steps.length}
        </span>
        {done && !mine ? (
          <SwankButton
            size="sm"
            onClick={() => {
              setTyped({})
              restart()
            }}
          >
            Watch again
          </SwankButton>
        ) : (
          <SwankButton size="sm" variant={mine ? "primary" : undefined} onClick={() => setMine(!mine)}>
            {mine ? `Give back to ${agent}` : "Take over"}
          </SwankButton>
        )}
      </div>
    </section>
  )
}
