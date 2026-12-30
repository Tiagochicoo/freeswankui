"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { clock } from "@/components/swank/elapsed-time"
import { cn } from "@/lib/utils"

export type TimePart = { label: string; seconds: number; tone?: Tone }

export function AgentTimeSplit({ title, parts, ticks = 60, className }: { title: string; parts: TimePart[]; ticks?: number; className?: string }) {
  const [over, setOver] = React.useState<number>()
  const total = parts.reduce((sum, part) => sum + part.seconds, 0)
  const palette: Tone[] = ["blue", "violet", "amber", "gray", "green", "red"]
  const tone = (i: number) => parts[i].tone ?? palette[i % 6]
  const owner = Array.from({ length: ticks }, (_, i) => {
    let left = ((i + 0.5) / ticks) * total
    return parts.findIndex((part) => (left -= part.seconds) <= 0)
  })
  // Rounds down, then hands the points left over to the largest remainders, so the shares add up to 100.
  const exact = parts.map((part) => (total ? (part.seconds / total) * 100 : 0))
  const spare = Math.round(exact.reduce((sum, value) => sum + value % 1, 0))
  const lucky = exact.map((value, i) => [value % 1, i]).toSorted((a, b) => b[0] - a[0]).slice(0, spare).map(([, i]) => i)
  const share = (i: number) => Math.floor(exact[i]) + (lucky.includes(i) ? 1 : 0)
  return (
    <Card className={className} title={title}>
      <p className="text-2xl font-semibold tracking-[-0.02em] tabular-nums">{clock(total)}</p>
      <div aria-hidden className="mt-3 flex h-10 gap-[2px]" onMouseLeave={() => setOver(undefined)}>
        {owner.map((part, i) => (
          <span
            key={i}
            onMouseEnter={() => setOver(part)}
            className={cn("flex-1 rounded-full transition-opacity", tones[tone(part)].solid, over !== undefined && over !== part && "opacity-20")}
          />
        ))}
      </div>
      <dl className="mt-3">
        {parts.map((part, i) => (
          <div key={part.label} onMouseEnter={() => setOver(i)} onMouseLeave={() => setOver(undefined)} className={cn("flex h-8 items-center gap-2 border-border/60 transition-opacity not-first:border-t", over !== undefined && over !== i && "opacity-50")}>
            <span aria-hidden className={cn("h-3 w-1 rounded-full", tones[tone(i)].solid)} />
            <dt>{part.label}</dt>
            <dd className="ml-auto text-muted-foreground tabular-nums">{clock(part.seconds)}</dd>
            <dd className="w-10 text-right font-medium tabular-nums">{share(i)}%</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}
