"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { clock } from "@/components/swank/elapsed-time"
import { cn } from "@/lib/utils"

export type ReasoningPart = { label: string; kind: string; seconds: number }
export type ReasoningSummaryProps = { parts: ReasoningPart[]; models?: string[]; sources?: number; className?: string }
const order: Tone[] = ["blue", "violet", "amber", "green", "red", "gray"]

export function ReasoningSummary({ parts, models = [], sources, className }: ReasoningSummaryProps) {
  const [over, setOver] = React.useState<string>()
  const total = parts.reduce((sum, part) => sum + part.seconds, 0)
  const kinds = [...new Set(parts.map((part) => part.kind))]
  const tone = (kind: string) => order[kinds.indexOf(kind) % order.length]
  return (
    <Card
      className={className}
      title={`Worked for ${clock(total)}`}
      description={`${parts.length} steps${sources ? `, ${sources} sources` : ""}`}
      footer={models.length > 0 && <span>Used {models.join(" and ")}</span>}
    >
      <div className="flex h-8 gap-0.5" onMouseLeave={() => setOver(undefined)}>
        {parts.map((part, i) => (
          <span
            key={i}
            title={`${part.label}, ${part.seconds}s`}
            onMouseEnter={() => setOver(part.kind)}
            style={{ flexGrow: part.seconds }}
            className={cn(
              "min-w-1 rounded-[3px] transition-opacity first:rounded-l-lg last:rounded-r-lg",
              tones[tone(part.kind)].solid,
              over && over !== part.kind && "opacity-25"
            )}
          />
        ))}
      </div>
      <ul className="mt-3 space-y-1">
        {kinds.map((kind) => {
          const spent = parts.filter((part) => part.kind === kind).reduce((sum, part) => sum + part.seconds, 0)
          return (
            <li
              key={kind}
              onMouseEnter={() => setOver(kind)}
              onMouseLeave={() => setOver(undefined)}
              className="flex items-center gap-2 rounded-md py-0.5"
            >
              <span aria-hidden className={cn("size-2 rounded-full", tones[tone(kind)].solid)} />
              {kind}
              <span className="ml-auto text-muted-foreground tabular-nums">{clock(spent)}</span>
              <span className="w-9 text-right tabular-nums">{Math.round((spent / total) * 100)}%</span>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
