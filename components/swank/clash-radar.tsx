"use client"

import * as React from "react"

import { AgentMark } from "@/components/swank/agent-mark"
import { type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Card } from "@/components/swank/card"
import { cn } from "@/lib/utils"

export type Clash = {
  id: string
  file: string
  agents: string[]
  /** 0 to 1, 1 is colliding now. */ near: number
  /** Degrees around the radar. */ angle: number
}

export function ClashRadar({
  clashes,
  onHold,
  className,
}: {
  clashes: Clash[]
  /** Pauses one of the agents. */ onHold?: (id: string) => void
  className?: string
}) {
  const [picked, setPicked] = React.useState<string | undefined>(clashes.toSorted((a, b) => b.near - a.near)[0]?.id)
  const clash = clashes.find((item) => item.id === picked)
  const tone = (near: number): Tone => (near > 0.7 ? "red" : near > 0.4 ? "amber" : "green")
  return (
    <Card
      className={className}
      title="Collisions ahead"
      description={`${clashes.filter((item) => item.near > 0.7).length} very close, ${clashes.length} watched`}
    >
      <div className="relative mx-auto aspect-square w-full max-w-64 overflow-hidden rounded-full bg-muted/40 ring-1 ring-border/70">
        {[33, 66].map((size) => (
          <span
            key={size}
            aria-hidden
            className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full border border-border"
            style={{ width: `${size}%`, height: `${size}%` }}
          />
        ))}
        <span aria-hidden className="absolute inset-y-0 left-1/2 w-px bg-border/70" />
        <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-border/70" />
        <span
          aria-hidden
          className="absolute inset-0 animate-spin rounded-full bg-[conic-gradient(transparent_75%,var(--color-blue-500))] opacity-20 [animation-duration:5s] motion-reduce:hidden"
        />
        {clashes.map((item) => {
          const r = 46 * (1 - item.near) + 3
          const a = (item.angle * Math.PI) / 180
          return (
            <button
              key={item.id}
              type="button"
              aria-label={`${item.file}, ${item.agents.join(" and ")}`}
              aria-pressed={picked === item.id}
              onClick={() => setPicked(item.id)}
              className={cn(
                "absolute flex size-7 -translate-1/2 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground/10 aria-pressed:ring-1 aria-pressed:ring-foreground/30"
              )}
              style={{ left: `${50 + r * Math.cos(a)}%`, top: `${50 + r * Math.sin(a)}%` }}
            >
              <span className={cn("size-3 rounded-full ring-2 ring-card", tones[tone(item.near)].solid)} />
            </button>
          )
        })}
      </div>
      <div className="mt-4 flex min-h-13 items-center gap-3 rounded-xl bg-muted/60 px-3 py-2">
        {clash ? (
          <>
            <span className="flex gap-1">
              {clash.agents.map((agent) => (
                <AgentMark key={agent} name={agent} />
              ))}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-xs font-medium">{clash.file}</p>
              <p className="text-xs text-muted-foreground">{clash.agents.join(" and ")}</p>
            </div>
            {onHold && (
              <SwankButton size="sm" onClick={() => onHold(clash.id)}>
                Hold one
              </SwankButton>
            )}
          </>
        ) : (
          <span className="text-muted-foreground">Select a dot</span>
        )}
      </div>
    </Card>
  )
}
