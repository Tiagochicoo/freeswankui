"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type Tip = { id: string; title: string; body: string; icon: React.ReactNode; action: string }

export function TipsPanel({
  title,
  tips,
  taken,
  onTake,
  className,
}: {
  title: string
  tips: Tip[]
  /** Ids of the tips already followed. */ taken: string[]
  onTake: (id: string) => void
  className?: string
}) {
  return (
    <section className={cn("w-full text-[13px]", className)}>
      <div className="mb-3 flex items-center gap-3">
        <h3 className="font-medium">{title}</h3>
        <span aria-hidden className="ml-auto h-1.5 w-20 max-sm:hidden overflow-hidden rounded-full bg-foreground/10">
          <span
            className="block h-full rounded-full bg-emerald-600 transition-[width] duration-500 motion-reduce:transition-none dark:bg-emerald-500"
            style={{ width: `${tips.length ? (taken.length / tips.length) * 100 : 0}%` }}
          />
        </span>
        <span className="whitespace-nowrap text-muted-foreground tabular-nums max-sm:ml-auto">
          {taken.length} of {tips.length} done
        </span>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {tips.map((tip) => {
          const done = taken.includes(tip.id)
          return (
            <li
              key={tip.id}
              className={cn("flex flex-col rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70 transition-colors", done && "bg-muted/40")}
            >
              <span
                aria-hidden
                className={cn(
                  "mb-3 flex size-8 items-center justify-center rounded-lg bg-muted [&_svg]:size-4",
                  done && "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                )}
              >
                {done ? <Check /> : tip.icon}
              </span>
              <p className="font-medium">{tip.title}</p>
              <p className="mt-0.5 mb-3 flex-1 text-pretty text-muted-foreground">{tip.body}</p>
              {done ? (
                <span role="status" className="flex h-7 items-center text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Done
                </span>
              ) : (
                <SwankButton size="sm" className="self-start" onClick={() => onTake(tip.id)}>
                  {tip.action}
                </SwankButton>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
