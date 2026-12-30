"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { shortTokens } from "@/components/swank/context-window"
import { cn } from "@/lib/utils"

export type TokenRun = { label: string; tokens: number; model: string }

export function TokenLimit({ runs, limit, className }: { runs: TokenRun[]; limit: number; className?: string }) {
  const [over, setOver] = React.useState<TokenRun>()
  const max = Math.max(limit * 1.1, ...runs.map((run) => run.tokens))
  const models = [...new Set(runs.map((run) => run.model))]
  const order: Tone[] = ["blue", "violet", "green"]
  const above = runs.filter((run) => run.tokens > limit).length
  return (
    <Card
      className={className}
      title={over ? over.label : "Tokens per run"}
      description={over ? `${shortTokens(over.tokens)}, ${over.model}` : `${above} of ${runs.length} runs went over ${shortTokens(limit)}`}
    >
      <p className="text-2xl font-semibold tracking-[-0.02em] tabular-nums">
        {shortTokens(runs.reduce((sum, run) => sum + run.tokens, 0) / runs.length)}{" "}
        <span className="text-[13px] font-normal tracking-normal text-muted-foreground">on average</span>
      </p>
      <div className="relative mt-4 flex h-32 items-end gap-1" onMouseLeave={() => setOver(undefined)}>
        {runs.map((run) => (
          <span
            key={run.label}
            title={`${run.label}, ${shortTokens(run.tokens)}`}
            onMouseEnter={() => setOver(run)}
            className={cn("flex h-full flex-1 flex-col justify-end transition-opacity", over && over !== run && "opacity-35")}
          >
            {run.tokens > limit && <span className="rounded-t-[min(4px,var(--radius,4px))] bg-pink-500" style={{ height: `${((run.tokens - limit) / max) * 100}%` }} />}
            <span
              className={cn(run.tokens <= limit && "rounded-t-[min(4px,var(--radius,4px))]", tones[order[models.indexOf(run.model) % 3]].solid)}
              style={{ height: `${(Math.min(run.tokens, limit) / max) * 100}%` }}
            />
          </span>
        ))}
        <span aria-hidden className="absolute inset-x-0 border-t border-dashed border-foreground/50" style={{ bottom: `${(limit / max) * 100}%` }} />
      </div>
      <ul className="mt-3 flex gap-4 text-xs text-muted-foreground">
        {models.map((model, i) => (
          <li key={model} className="flex items-center gap-1.5">
            <span aria-hidden className={cn("size-2 rounded-full", tones[order[i % 3]].solid)} />
            {model}
          </li>
        ))}
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="size-2 rounded-full bg-pink-500" />
          Over the limit
        </li>
      </ul>
    </Card>
  )
}
