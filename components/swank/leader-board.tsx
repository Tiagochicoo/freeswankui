"use client"

import * as React from "react"
import { ArrowDown, ArrowUp } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { cn } from "@/lib/utils"

export type LeaderEntry = {
  id: string
  name: string
  score: number
  /** The place they had before, to show who went up or down. */
  before?: number
}

export type LeaderBoardProps = {
  /** In any order. The highest score comes first. */
  entries: LeaderEntry[]
  /** The id of the person looking at it. */
  you?: string
  /** How many places to show from the top. */
  top?: number
  /** What is counted, such as "points". */
  unit?: string
  /** Turns a score into text. */ formatScore?: (score: number) => string
  className?: string
}

const medals = [
  "from-amber-300 to-amber-500 text-amber-950",
  "from-slate-200 to-slate-400 text-slate-900",
  "from-orange-300 to-orange-500 text-orange-950",
]

export function LeaderBoard({
  entries,
  you,
  top = 5,
  unit = "points",
  formatScore = (score) => score.toLocaleString("en-GB"),
  className,
}: LeaderBoardProps) {
  const list = React.useRef<HTMLOListElement>(null)
  const places = React.useRef(new Map<string, number>())
  const sorted = entries.toSorted((a, b) => b.score - a.score)
  /** Equal scores share a place. */
  const placeOf = (entry: LeaderEntry) => sorted.findIndex((one) => one.score === entry.score) + 1
  const mine = sorted.findIndex((entry) => entry.id === you)
  // The top, and the people right around you when you are further down.
  const shown = sorted.map((entry, i) => ({ entry, i })).filter(({ i }) => i < top || (mine >= top && Math.abs(i - mine) <= 1))
  const ahead = mine > 0 ? sorted.slice(0, mine).findLast((entry) => entry.score > sorted[mine].score) : undefined
  const best = sorted[0]?.score || 1
  const order = shown.map(({ entry }) => entry.id).join()
  React.useLayoutEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const next = new Map<string, number>()
    for (const row of list.current?.querySelectorAll<HTMLElement>("[data-id]") ?? []) {
      const [id, now] = [row.dataset.id!, row.offsetTop]
      const old = places.current.get(id)
      next.set(id, now)
      if (still || old === now) continue
      if (old === undefined) {
        if (places.current.size) row.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 })
      } else
        row.animate([{ transform: `translateY(${old - now}px)` }, { transform: "none" }], { duration: 550, easing: "cubic-bezier(0.3,1.15,0.4,1)" })
    }
    places.current = next
  }, [order])
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <ol ref={list} className="relative">
        {shown.map(({ entry, i }, at) => {
          const place = placeOf(entry)
          const change = entry.before === undefined ? 0 : entry.before - place
          const isYou = entry.id === you
          return (
            <React.Fragment key={entry.id}>
              {at > 0 && shown[at - 1].i < i - 1 && (
                <li aria-hidden className="flex h-6 items-center gap-1 pl-5">
                  {[0, 1, 2].map((dot) => (
                    <span key={dot} className="size-1 rounded-full bg-foreground/25" />
                  ))}
                </li>
              )}
              <li
                data-id={entry.id}
                value={place}
                aria-current={isYou || undefined}
                className={cn(
                  "relative flex h-13 list-none items-center gap-3 rounded-xl px-2.5",
                  isYou ? "z-10 bg-brand-500/10 ring-1 ring-brand-500/40" : "bg-card"
                )}
              >
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums",
                    place <= 3
                      ? cn("bg-linear-to-b shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_1px_2px_rgb(0_0_0/0.2)]", medals[place - 1])
                      : "text-muted-foreground"
                  )}
                >
                  <span className="sr-only">Place </span>
                  {place}
                </span>
                <SwankAvatar name={entry.name} className="size-7.5" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5">
                    <span className="truncate font-medium">{entry.name}</span>
                    {isYou && (
                      <span className="shrink-0 rounded-md bg-brand-600 px-1.5 text-[11px] leading-4.5 font-medium text-white dark:bg-brand-500">
                        You
                      </span>
                    )}
                  </p>
                  <div aria-hidden className="mt-1.5 h-1 rounded-full bg-foreground/8">
                    <div
                      className={cn("h-full rounded-full transition-[width] duration-500", isYou ? "bg-brand-500" : "bg-foreground/35")}
                      style={{ width: `${(entry.score / best) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="w-17 shrink-0 text-right">
                  <p className="font-semibold tabular-nums">{formatScore(entry.score)}</p>
                  <p
                    className={cn(
                      "flex items-center justify-end gap-0.5 text-xs tabular-nums",
                      change > 0 ? "text-emerald-700 dark:text-emerald-400" : change < 0 ? "text-red-700 dark:text-red-400" : "text-muted-foreground"
                    )}
                  >
                    {change > 0 ? (
                      <ArrowUp aria-label="up" className="size-3" />
                    ) : change < 0 ? (
                      <ArrowDown aria-label="down" className="size-3" />
                    ) : null}
                    {change ? Math.abs(change) : "same"}
                  </p>
                </div>
              </li>
            </React.Fragment>
          )
        })}
      </ol>
      {mine >= 0 && (
        <p aria-live="polite" className="mt-3 border-t border-border/70 pt-3 text-center text-muted-foreground">
          {ahead ? (
            <>
              <span className="font-semibold text-foreground tabular-nums">
                {formatScore(ahead.score - sorted[mine].score + 1)} {unit}
              </span>{" "}
              to pass {ahead.name}
            </>
          ) : (
            "You are at the top. Keep going!"
          )}
        </p>
      )}
    </div>
  )
}
