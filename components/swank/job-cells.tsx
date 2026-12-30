"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Card } from "@/components/swank/card"
import { cn } from "@/lib/utils"

export type FanJob = { id: string; label: string; state: "waiting" | "running" | "done" | "failed"; note?: string }

export function JobCells({
  title,
  jobs,
  onRetry,
  className,
}: {
  title: string
  jobs: FanJob[]
  onRetry?: (ids: string[]) => void
  className?: string
}) {
  const [picked, setPicked] = React.useState<string>()
  const count = (state: FanJob["state"]) => jobs.filter((job) => job.state === state).length
  const job = jobs.find((item) => item.id === picked) ?? jobs.find((item) => item.state === "failed")
  const failed = jobs.filter((item) => item.state === "failed")
  const color = {
    waiting: "bg-foreground/8",
    running: "bg-brand-500/60 animate-pulse motion-reduce:animate-none",
    done: "bg-emerald-600 dark:bg-emerald-500",
    failed: "bg-red-600 dark:bg-red-500",
  }
  return (
    <Card
      className={className}
      title={title}
      description={`${count("done")} of ${jobs.length} finished`}
      action={
        failed.length > 0 && (
          <SwankButton size="sm" onClick={() => onRetry?.(failed.map((item) => item.id))}>
            <RotateCcw />
            Retry {failed.length}
          </SwankButton>
        )
      }
    >
      <div role="group" aria-label="Jobs" className="grid grid-cols-[repeat(auto-fill,minmax(14px,1fr))] gap-1">
        {jobs.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-label={`${item.label}, ${item.state}`}
            aria-pressed={job?.id === item.id}
            onClick={() => setPicked(item.id)}
            onMouseEnter={() => setPicked(item.id)}
            className={cn(
              "aspect-square rounded-[min(4px,var(--radius,4px))] transition-[background-color,scale] duration-300 outline-none hover:scale-115 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-foreground/60 aria-pressed:ring-offset-1 aria-pressed:ring-offset-card",
              color[item.state]
            )}
          />
        ))}
      </div>
      <div className="mt-4 flex h-14 items-center gap-3 rounded-xl bg-muted/60 px-3">
        {job ? (
          <>
            <span aria-hidden className={cn("size-2.5 shrink-0 rounded-[3px]", color[job.state])} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{job.label}</p>
              <p className="truncate text-xs text-muted-foreground">
                {job.note ?? { waiting: "In the queue", running: "Working on it", done: "Finished", failed: "Failed" }[job.state]}
              </p>
            </div>
            {job.state === "failed" && (
              <SwankButton size="sm" variant="ghost" onClick={() => onRetry?.([job.id])}>
                Retry
              </SwankButton>
            )}
          </>
        ) : (
          <span className="text-muted-foreground">Point at a cell to see the job</span>
        )}
      </div>
    </Card>
  )
}
