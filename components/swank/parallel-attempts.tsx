"use client"

import { Undo2 } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { clock } from "@/components/swank/elapsed-time"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type Attempt = {
  id: string
  name: string
  approach: string
  tests: [number, number]
  seconds: number
  cost: number
  lines: number
  running?: boolean
}

export function ParallelAttempts({
  attempts,
  kept,
  onKeep,
  className,
}: {
  attempts: Attempt[]
  kept?: string
  onKeep: (id: string | undefined) => void
  className?: string
}) {
  const ready = attempts.filter((item) => !item.running)
  const best = ready.toSorted((a, b) => b.tests[0] / b.tests[1] - a.tests[0] / a.tests[1] || a.cost - b.cost)[0]
  const low = (key: "seconds" | "cost" | "lines") => Math.min(...ready.map((item) => item[key]))
  return (
    <div className={cn("grid w-full gap-3 text-[13px] sm:auto-cols-fr sm:grid-flow-col", className)}>
      {attempts.map((item) => {
        const all = item.tests[0] === item.tests[1]
        const closed = kept && kept !== item.id
        return (
          <article
            key={item.id}
            className={cn(
              "flex flex-col rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70 transition-[opacity,box-shadow]",
              kept === item.id && "ring-2 ring-emerald-600 dark:ring-emerald-500",
              closed && "opacity-45"
            )}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{item.name}</h3>
              {item.running ? <Spinner className="size-3.5" /> : item === best && !kept && <Badge tone="blue">Suggested</Badge>}
            </div>
            <p className="mt-1 min-h-10 leading-5 text-muted-foreground">{item.approach}</p>
            <div className="mt-3">
              <p className="flex justify-between">
                <span className="text-muted-foreground">Tests</span>
                <span
                  className={cn(
                    "font-medium tabular-nums",
                    !item.running && (all ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400")
                  )}
                >
                  {item.tests[0]} of {item.tests[1]}
                </span>
              </p>
              <span aria-hidden className="mt-1.5 flex gap-0.5">
                {Array.from({ length: item.tests[1] }, (_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1.5 flex-1 rounded-full",
                      i < item.tests[0] ? "bg-emerald-600 dark:bg-emerald-500" : item.running ? "bg-foreground/10" : "bg-red-500"
                    )}
                  />
                ))}
              </span>
            </div>
            <dl className="mt-3 flex-1 space-y-1.5">
              {(
                [
                  ["Time", clock(item.seconds), "seconds"],
                  ["Cost", `$${item.cost.toFixed(2)}`, "cost"],
                  ["Changed lines", String(item.lines), "lines"],
                ] as const
              ).map(([label, text, key]) => (
                <div key={label} className="flex justify-between">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className={cn("tabular-nums", !item.running && item[key] === low(key) && "font-semibold")}>{text}</dd>
                </div>
              ))}
            </dl>
            <SwankButton
              className="mt-4"
              disabled={item.running || !!closed}
              variant={item === best && !kept ? "primary" : undefined}
              onClick={() => onKeep(kept === item.id ? undefined : item.id)}
            >
              {kept === item.id ? (
                <>
                  <Undo2 />
                  Reopen all
                </>
              ) : closed ? (
                "Closed"
              ) : item.running ? (
                "Still running"
              ) : (
                "Keep this one"
              )}
            </SwankButton>
          </article>
        )
      })}
    </div>
  )
}
