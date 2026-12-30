"use client"

import * as React from "react"
import { Check, CornerDownRight } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { cn } from "@/lib/utils"

export type RefineRound = { /** 0 to 100 */ score: number; draft: string; critique: string[] }

export function DraftRefiner({
  agent,
  rounds,
  goal,
  className,
}: {
  agent: string
  rounds: RefineRound[]
  /** Score to reach. */ goal: number
  className?: string
}) {
  const [at, setAt] = React.useState(rounds.length - 1)
  const round = rounds[at]
  const x = (i: number) => (rounds.length === 1 ? 50 : 6 + (i / (rounds.length - 1)) * 88)
  const low = Math.max(0, Math.min(goal, ...rounds.map((item) => item.score)) - 12)
  const y = (score: number) => 100 - ((score - low) / (104 - low)) * 100
  return (
    <Card
      className={className}
      title={
        <span className="flex items-center gap-2">
          <AgentMark name={agent} />
          Round {at + 1} of {rounds.length}
        </span>
      }
      action={<Badge tone={round.score >= goal ? "green" : "amber"}>{round.score} of 100</Badge>}
    >
      <div className="relative h-24">
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          <line
            x1="0"
            x2="100"
            y1={y(goal)}
            y2={y(goal)}
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
            className="stroke-emerald-600/60 dark:stroke-emerald-500/60"
          />
          <polyline
            points={rounds.map((item, i) => `${x(i)},${y(item.score)}`).join(" ")}
            fill="none"
            strokeWidth="2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            className="stroke-brand-600 dark:stroke-brand-500"
          />
        </svg>
        <span className="absolute left-0 -translate-y-full pb-0.5 text-[11px] text-emerald-700 dark:text-emerald-400" style={{ top: `${y(goal)}%` }}>
          Goal {goal}
        </span>
        {rounds.map((item, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Round ${i + 1}, ${item.score} points`}
            aria-pressed={at === i}
            onClick={() => setAt(i)}
            className="absolute flex size-7 -translate-1/2 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
            style={{ left: `${x(i)}%`, top: `${y(item.score)}%` }}
          >
            <span
              className={cn(
                "rounded-full ring-2 transition-[width,height] duration-200",
                at === i ? "size-3.5 bg-brand-600 ring-card dark:bg-brand-500" : "size-2.5 bg-card ring-brand-600 dark:ring-brand-500"
              )}
            />
          </button>
        ))}
      </div>
      <blockquote
        key={at}
        className="mt-4 min-h-19 rounded-xl bg-muted/60 px-3.5 py-3 leading-5.5 transition-opacity duration-300 starting:opacity-0"
      >
        {round.draft}
      </blockquote>
      <ul className="mt-3 min-h-12 space-y-1.5">
        {round.critique.length ? (
          round.critique.map((text) => (
            <li key={text} className="flex gap-2 text-muted-foreground">
              <CornerDownRight aria-hidden className="mt-0.5 size-3.5 shrink-0" />
              {text}
            </li>
          ))
        ) : (
          <li className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
            <Check aria-hidden className="size-3.5" />
            Good enough to send
          </li>
        )}
      </ul>
    </Card>
  )
}
