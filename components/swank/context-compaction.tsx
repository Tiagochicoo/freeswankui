"use client"

import * as React from "react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Card } from "@/components/swank/card"
import { Disclosure } from "@/components/swank/collapse"
import { shortTokens } from "@/components/swank/context-window"
import { cn } from "@/lib/utils"

export type ContextTurn = { id: string; label: string; tokens: number; summary?: boolean }
export type ContextCompactionProps = {
  turns: ContextTurn[]
  limit: number
  /** Share at which it compacts, 0 to 1. */ threshold?: number
  onCompact: () => void
  className?: string
}

export function ContextCompaction({ turns, limit, threshold = 0.85, onCompact, className }: ContextCompactionProps) {
  const [open, setOpen] = React.useState(false)
  const used = turns.reduce((sum, turn) => sum + turn.tokens, 0)
  const close = used / limit > threshold - 0.12
  const summary = turns.find((turn) => turn.summary)
  return (
    <Card
      className={className}
      title="Memory"
      description={
        <span className="tabular-nums">
          {Math.round((used / limit) * 100)}% full, compacts at {Math.round(threshold * 100)}%
        </span>
      }
      action={
        <SwankButton size="sm" onClick={onCompact} disabled={turns.length < 3}>
          Compact now
        </SwankButton>
      }
    >
      <div className="relative flex h-10 gap-0.5 overflow-hidden rounded-xl bg-muted/70 p-1">
        {turns.map((turn) => (
          <span
            key={turn.id}
            title={`${turn.label}, ${shortTokens(turn.tokens)}`}
            style={{ width: `${(turn.tokens / limit) * 100}%` }}
            className={cn(
              "h-full shrink-0 rounded-md transition-[width,opacity] duration-500 motion-reduce:transition-none motion-safe:starting:w-0! motion-safe:starting:opacity-0",
              turn.summary ? tones.violet.solid : close ? tones.amber.solid : tones.blue.solid
            )}
          />
        ))}
        <span aria-hidden className="absolute inset-y-0 w-px bg-foreground/40" style={{ left: `${threshold * 100}%` }} />
      </div>
      {/* Always as tall as four rows, so the card keeps its size as turns come and go. */}
      <ul className="mt-3 h-28">
        {turns.slice(-4).map((turn) => (
          <li key={turn.id} className="flex items-center h-7 gap-2 transition-opacity duration-300 motion-safe:starting:opacity-0">
            <span aria-hidden className={cn("size-2 rounded-full", turn.summary ? tones.violet.solid : close ? tones.amber.solid : tones.blue.solid)} />
            <span className="min-w-0 flex-1 truncate">{turn.label}</span>
            <span className="text-xs text-muted-foreground tabular-nums">{shortTokens(turn.tokens)}</span>
          </li>
        ))}
      </ul>
      {summary && (
        <Disclosure className="mt-2 border-t border-border/70 pt-1" open={open} onOpenChange={setOpen} title="What the summary keeps">
          <p className="pb-1 pl-5.5 leading-5 text-muted-foreground">{summary.label}</p>
        </Disclosure>
      )}
    </Card>
  )
}
