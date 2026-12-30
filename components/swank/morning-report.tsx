"use client"

import * as React from "react"

import { AgentMark } from "@/components/swank/agent-mark"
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
  const step = 100 / (activity.length - 1)
  const points = activity.map((item, i) => [i * step, 40 - (item.count / max) * 34] as const)
  const line = points.map(([x, y], i) => (i ? `C${x - step / 2} ${points[i - 1][1]} ${x - step / 2} ${y} ${x} ${y}` : `M${x} ${y}`)).join("")
  return (
    <section aria-label={title} className={cn("w-full rounded-2xl bg-card p-5 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-baseline justify-between">
        <h3 className="text-base font-semibold tracking-[-0.01em]">{title}</h3>
        <span className="text-muted-foreground tabular-nums">{activity.reduce((sum, item) => sum + item.count, 0)} actions</span>
      </div>
      <svg
        viewBox="0 0 100 42"
        preserveAspectRatio="none"
        role="img"
        aria-label={`Most active around ${activity.toSorted((a, b) => b.count - a.count)[0].hour}`}
        className="mt-3 h-20 w-full text-blue-600 dark:text-blue-400"
      >
        <path d={`${line}V42H0Z`} fill="currentColor" opacity="0.1" />
        <path d={line} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-1 flex justify-between text-[11px] text-muted-foreground tabular-nums">
        {activity.map((item, i) => (
          <span key={item.hour} className={cn(i % 2 && "max-sm:hidden")}>
            {item.hour}
          </span>
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {(["Needs you", "Failed", "Done"] as const).map((column) => {
          const list = items.filter((item) => item.column === column && !gone.includes(item.id))
          return (
            <div key={column} className="rounded-xl bg-muted/50 p-2">
              <h4 className="flex justify-between px-1.5 pb-2 font-medium">
                {column}
                <span className="text-muted-foreground tabular-nums">{list.length}</span>
              </h4>
              <ul className="space-y-2">
                {list.map((item) => (
                  <li key={item.id} className="rounded-lg bg-card p-2.5 shadow-xs ring-1 ring-border/70">
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <AgentMark name={item.agent} className="size-3.5" />
                      {item.agent}
                    </p>
                    <p className="mt-1 leading-4.5">{item.title}</p>
                    {item.action && (
                      <SwankButton
                        size="sm"
                        className="mt-2 w-full"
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
          )
        })}
      </div>
    </section>
  )
}
