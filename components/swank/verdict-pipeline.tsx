"use client"

import * as React from "react"

import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type VerdictStage = {
  id: string
  title: string
  icon: React.ReactNode
  received: string
  decided: string
  passed: string
  /** 0 to 1 */ sure?: number
  state: "done" | "running" | "waiting" | "stopped"
}

export function VerdictPipeline({ stages, className }: { stages: VerdictStage[]; className?: string }) {
  const [picked, setPicked] = React.useState<string>()
  const live = stages.find((stage) => stage.state === "running") ?? stages.findLast((stage) => stage.state !== "waiting") ?? stages[0]
  const open = stages.find((stage) => stage.id === picked) ?? live
  return (
    <div className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <ol className="flex gap-0 overflow-x-auto p-4">
        {stages.map((stage, i) => {
          const passed = stage.state === "done"
          return (
            <li key={stage.id} className="flex min-w-28 flex-1 flex-col items-center">
              <div className="flex w-full items-center">
                <span
                  aria-hidden
                  className={cn(
                    "h-0.5 flex-1 rounded-full",
                    i === 0 ? "opacity-0" : stages[i - 1].state === "done" ? "bg-blue-600 dark:bg-blue-500" : "bg-border"
                  )}
                />
                <button
                  type="button"
                  aria-label={`${stage.title}, ${stage.state}`}
                  aria-pressed={open.id === stage.id}
                  onClick={() => setPicked(stage.id)}
                  className={cn(
                    "relative mx-2 flex size-11 shrink-0 items-center justify-center rounded-2xl ring-1 transition-[background-color,box-shadow] outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4.5",
                    passed
                      ? "bg-blue-600 text-white ring-blue-600 dark:bg-blue-500 dark:ring-blue-500"
                      : stage.state === "running"
                        ? "text-blue-600 ring-2 ring-blue-500 dark:text-blue-400"
                        : stage.state === "stopped"
                          ? "bg-red-600 text-white ring-red-600"
                          : "text-muted-foreground ring-border",
                    open.id === stage.id && "ring-offset-3 ring-offset-card"
                  )}
                >
                  {stage.icon}
                </button>
                <span
                  aria-hidden
                  className={cn(
                    "h-0.5 flex-1 rounded-full",
                    i === stages.length - 1 ? "opacity-0" : passed ? "bg-blue-600 dark:bg-blue-500" : "bg-border"
                  )}
                />
              </div>
              <span className={cn("mt-2.5 text-center font-medium", stage.state === "waiting" && "text-muted-foreground")}>{stage.title}</span>
            </li>
          )
        })}
      </ol>
      <dl key={open.id} className="grid border-t border-border/70 transition-opacity duration-300 sm:grid-cols-3 starting:opacity-0">
        {[
          ["Received", open.received],
          ["Decided", open.state === "running" ? "Thinking" : open.decided],
          ["Passed on", open.state === "done" ? open.passed : "Nothing yet"],
        ].map(([label, text], i) => (
          <div key={label} className="border-border/70 p-4 max-sm:border-t max-sm:first:border-t-0 sm:border-l sm:first:border-l-0">
            <dt className="flex justify-between text-xs text-muted-foreground">
              {label}
              {i === 1 && open.sure !== undefined && open.state === "done" && (
                <span className="tabular-nums">{Math.round(open.sure * 100)}% sure</span>
              )}
            </dt>
            <dd className="mt-1 leading-5">{text === "Thinking" ? <ShimmerText>Thinking</ShimmerText> : text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
