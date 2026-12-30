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
      <dl className="mt-3 space-y-1">
        {parts.map((part, i) => (
          <div key={part.label} onMouseEnter={() => setOver(i)} onMouseLeave={() => setOver(undefined)} className="flex items-center gap-2 py-0.5">
            <span aria-hidden className={cn("h-3 w-1 rounded-full", tones[tone(i)].solid)} />
            <dt>{part.label}</dt>
            <dd className="ml-auto text-muted-foreground tabular-nums">{clock(part.seconds)}</dd>
            <dd className="w-9 text-right tabular-nums">{Math.round((part.seconds / total) * 100)}%</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}
