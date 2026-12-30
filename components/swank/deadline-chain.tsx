"use client"

import { Minus, Plus } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type PathTask = { id: string; title: string; agent: string; /** Minutes. */ time: number; after?: string[] }

export function DeadlineChain({
  tasks,
  onTimeChange,
  className,
}: {
  /** In an order where every task follows those it waits for. */ tasks: PathTask[]
  onTimeChange?: (id: string, time: number) => void
  className?: string
}) {
  const start = new Map<string, number>()
  for (const task of tasks)
    start.set(task.id, Math.max(0, ...(task.after ?? []).map((id) => start.get(id)! + tasks.find((other) => other.id === id)!.time)))
  const end = (task: PathTask) => start.get(task.id)! + task.time
  const total = Math.max(...tasks.map(end))
  const main = new Set<string>()
  const walk = (task?: PathTask) => {
    if (!task) return
    main.add(task.id)
    walk(tasks.find((other) => task.after?.includes(other.id) && end(other) === start.get(task.id)))
  }
  walk(tasks.find((task) => end(task) === total))
  const slack = (task: PathTask) =>
    Math.min(total, ...tasks.filter((other) => other.after?.includes(task.id)).map((other) => start.get(other.id)!)) - end(task)
  return (
    <div className={cn("@container w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <p className="mb-4 flex items-baseline gap-2">
        <span className="text-lg font-semibold tracking-[-0.02em] tabular-nums">{total} min</span>
        <span className="text-muted-foreground">until everything is finished</span>
      </p>
      <ul className="space-y-3 @lg:space-y-2">
        {tasks.map((task) => {
          const hot = main.has(task.id)
          return (
            <li key={task.id} className="grid grid-cols-[minmax(0,1fr)_64px] items-center gap-x-3 gap-y-1 @lg:grid-cols-[170px_1fr_64px]">
              <span className="flex min-w-0 items-center gap-2">
                <AgentMark name={task.agent} />
                <span className={cn("truncate", hot && "font-medium")}>{task.title}</span>
              </span>
              <span className="relative order-last col-span-2 h-6 rounded-lg bg-muted/50 @lg:order-none @lg:col-span-1 @lg:h-7">
                {slack(task) > 0 && (
                  <span
                    aria-hidden
                    className="absolute inset-y-0 rounded-r-lg border border-l-0 border-dashed border-foreground/15 transition-[left,width] duration-400"
                    style={{ left: `${(end(task) / total) * 100}%`, width: `${(slack(task) / total) * 100}%` }}
                  />
                )}
                <span
                  className={cn(
                    "absolute inset-y-0 flex items-center overflow-hidden rounded-lg px-1.5 text-xs @lg:px-2 font-medium tabular-nums transition-[left,width,background-color] duration-400 motion-reduce:transition-none",
                    hot ? "bg-brand-600 text-white dark:bg-brand-500" : "bg-foreground/12"
                  )}
                  style={{ left: `${(start.get(task.id)! / total) * 100}%`, width: `${(task.time / total) * 100}%` }}
                >
                  {task.time}m
                </span>
              </span>
              <span className="flex">
                {onTimeChange && (
                  <>
                    <IconButton small label={`Shorten ${task.title}`} disabled={task.time <= 5} onClick={() => onTimeChange(task.id, task.time - 5)}>
                      <Minus />
                    </IconButton>
                    <IconButton small label={`Lengthen ${task.title}`} onClick={() => onTimeChange(task.id, task.time + 5)}>
                      <Plus />
                    </IconButton>
                  </>
                )}
              </span>
            </li>
          )
        })}
      </ul>
      <p className="mt-4 flex gap-4 border-t border-border/70 pt-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-4 rounded-sm bg-brand-600 dark:bg-brand-500" />
          Decides the finish
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-4 rounded-sm border border-dashed border-foreground/30" />
          Room to spare
        </span>
      </p>
    </div>
  )
}
