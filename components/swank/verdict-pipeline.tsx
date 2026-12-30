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
    <div className={cn("@container w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <ol className="flex gap-0 overflow-x-auto px-2 py-4 @xl:px-4">
        {stages.map((stage, i) => {
          const passed = stage.state === "done"
          return (
            <li key={stage.id} className="flex min-w-14 flex-1 @xl:min-w-28 flex-col items-center">
              <div className="flex w-full items-center">
                <span
                  aria-hidden
                  className={cn(
                    "h-0.5 flex-1 rounded-full",
                    i === 0 ? "opacity-0" : stages[i - 1].state === "done" ? "bg-brand-600 dark:bg-brand-500" : "bg-border"
                  )}
                />
                <button
                  type="button"
                  aria-label={`${stage.title}, ${stage.state}`}
                  aria-pressed={open.id === stage.id}
                  onClick={() => setPicked(stage.id)}
                  className={cn(
                    "relative mx-1 flex size-10 @xl:mx-2 @xl:size-11 shrink-0 items-center justify-center rounded-2xl ring-1 transition-[background-color,box-shadow] outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4.5",
                    passed
                      ? "bg-brand-600 text-white ring-brand-600 dark:bg-brand-500 dark:ring-brand-500"
                      : stage.state === "running"
                        ? "text-brand-600 ring-2 ring-brand-500 dark:text-brand-400"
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
                    i === stages.length - 1 ? "opacity-0" : passed ? "bg-brand-600 dark:bg-brand-500" : "bg-border"
                  )}
                />
              </div>
              <span className={cn("mt-2.5 px-0.5 text-center text-[11px] leading-4 font-medium @xl:text-[13px]", stage.state === "waiting" && "text-muted-foreground")}>{stage.title}</span>
            </li>
          )
        })}
      </ol>
      <dl key={open.id} className="grid border-t border-border/70 transition-opacity duration-300 @xl:grid-cols-3 starting:opacity-0">
        {[
          ["Received", open.received],
          ["Decided", open.state === "running" ? "Thinking" : open.decided],
          ["Passed on", open.state === "done" ? open.passed : "Nothing yet"],
        ].map(([label, text], i) => (
          <div key={label} className="border-border/70 border-t p-4 first:border-t-0 @xl:border-t-0 @xl:border-l @xl:first:border-l-0">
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
