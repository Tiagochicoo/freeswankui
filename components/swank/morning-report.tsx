"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type RecapItem = { id: string; agent: string; title: string; column: "Needs you" | "Failed" | "Done"; action?: string }

export function MorningReport({
  title,
  activity,
  items,
  onAction,
  className,
}: {
  title: string
  /** Events per hour. */ activity: { hour: string; count: number }[]
  items: RecapItem[]
  onAction?: (id: string) => void
  className?: string
}) {
  const [gone, setGone] = React.useState<string[]>([])
  const max = Math.max(...activity.map((item) => item.count), 1)
  const step = 100 / Math.max(1, activity.length - 1)
  const points = activity.map((item, i) => [i * step, 40 - (item.count / max) * 34] as const)
  const line = points.map(([x, y], i) => (i ? `C${x - step / 2} ${points[i - 1][1]} ${x - step / 2} ${y} ${x} ${y}` : `M${x} ${y}`)).join("")
  const busiest = activity.toSorted((a, b) => b.count - a.count)[0]
  // Whatever waits for a person comes first, and failures right after.
  const open = items.filter((item) => item.column !== "Done" && !gone.includes(item.id)).toSorted((a, b) => Number(a.column === "Failed") - Number(b.column === "Failed"))
  const done = items.filter((item) => item.column === "Done")
  const heading = (text: string, count: number) => (
    <h4 className="mb-1 flex items-baseline gap-2 font-medium">
      {text}
      <span className="text-xs font-normal text-muted-foreground tabular-nums">{count}</span>
    </h4>
  )
  return (
    <section aria-label={title} className={cn("@container w-full rounded-2xl bg-card p-5 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-base font-semibold tracking-[-0.01em]">{title}</h3>
        <span className="text-xs text-muted-foreground tabular-nums">
          {activity.reduce((sum, item) => sum + item.count, 0)} actions{busiest && <span className="@max-md:hidden">, busiest at {busiest.hour}</span>}
        </span>
      </div>
      <svg
        viewBox="0 0 100 42"
        preserveAspectRatio="none"
        role="img"
        aria-label={busiest ? `Most active around ${busiest.hour}` : "No activity"}
        className="mt-3 h-18 w-full text-brand-600 dark:text-brand-400"
      >
        <path d={`${line}V42H0Z`} fill="currentColor" opacity="0.1" />
        <path d={line} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-1 flex justify-between text-[11px] text-muted-foreground tabular-nums">
        {activity.map((item, i) => (
          <span key={item.hour} className={cn(i % 2 && "@max-lg:hidden")}>
            {item.hour}
          </span>
        ))}
      </div>
      <div className="mt-4 grid gap-x-7 gap-y-5 border-t border-border/70 pt-4 @xl:grid-cols-[1.35fr_1fr]">
        <div>
          {heading("Needs you", open.length)}
          {open.length === 0 && <p className="py-3 text-muted-foreground">You are all caught up.</p>}
          <ul className="divide-y divide-border/60">
            {open.map((item) => (
              <li key={item.id} className="flex min-h-13 items-center gap-2.5 py-2">
                <AgentMark name={item.agent} tile />
                <div className="min-w-0 flex-1 leading-4.5">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.agent}</p>
                </div>
                {item.column === "Failed" && <Badge tone="red">Failed</Badge>}
                {item.action && (
                  <SwankButton
                    size="sm"
                    onClick={() => {
                      setGone([...gone, item.id])
                      onAction?.(item.id)
                    }}
                  >
                    {item.action}
                  </SwankButton>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          {heading("Done", done.length)}
          <ul className="space-y-2.5 pt-2">
            {done.map((item) => (
              <li key={item.id} className="flex items-start gap-2.5 leading-4.5">
                <span aria-hidden className="mt-px flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                  <Check className="size-2.5" strokeWidth={3} />
                </span>
                <span className="min-w-0 flex-1">
                  {item.title} <span className="text-muted-foreground">by {item.agent}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
