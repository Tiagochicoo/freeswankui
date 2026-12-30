"use client"

import * as React from "react"
import { ArrowDown, ArrowUp } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type QueuedTask = { id: string; title: string; minutes: number }
export type AgentTaskQueueProps = { agent: string; tasks: QueuedTask[]; onTasksChange: (tasks: QueuedTask[]) => void; className?: string }

export function AgentTaskQueue({ agent, tasks, onTasksChange, className }: AgentTaskQueueProps) {
  const [open, setOpen] = React.useState(false)
  const move = (i: number, by: number) => {
    const to = i + by
    if (to < 1 || to >= tasks.length) return
    const next = [...tasks]
    next.splice(to, 0, ...next.splice(i, 1))
    onTasksChange(next)
  }
  return (
    <section aria-label={`Queue of ${agent}`} className={cn("w-full text-[13px]", className)}>
      <div className="mb-3 flex items-center gap-2">
        <AgentMark name={agent} working={tasks.length > 0} />
        <h3 className="font-semibold">{agent}</h3>
        <span className="text-muted-foreground tabular-nums">
          {tasks.length} jobs, {tasks.reduce((sum, task) => sum + task.minutes, 0)} min
        </span>
        <SwankButton size="sm" variant="ghost" className="ml-auto" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Stack" : "Show all"}
        </SwankButton>
      </div>
      <ol
        className="relative transition-[height] duration-350 ease-out motion-reduce:transition-none"
        style={{ height: open ? tasks.length * 60 : 76 }}
      >
        {tasks.map((task, i) => (
          <li
            key={task.id}
            className="absolute inset-x-0 top-0 flex h-[52px] items-center gap-3 rounded-xl bg-card px-3.5 shadow-xs ring-1 ring-border/70 transition-[translate,scale,opacity] duration-350 ease-out motion-reduce:transition-none"
            style={{
              zIndex: tasks.length - i,
              translate: `0 ${open ? i * 60 : Math.min(i, 3) * 8}px`,
              scale: open ? "1" : `${1 - Math.min(i, 3) * 0.04}`,
              opacity: open || i < 3 ? 1 : 0,
            }}
          >
            <span className="w-4 text-center text-xs text-muted-foreground tabular-nums">
              {i === 0 ? <Spinner className="size-3.5 text-blue-600 dark:text-blue-400" /> : i + 1}
            </span>
            <span className="min-w-0 flex-1 truncate font-medium">{task.title}</span>
            <span className="text-xs text-muted-foreground tabular-nums">{task.minutes} min</span>
            {open && i > 0 && (
              <span className="-mr-1.5 flex">
                <IconButton small label={`Move ${task.title} up`} disabled={i === 1} onClick={() => move(i, -1)}>
                  <ArrowUp />
                </IconButton>
                <IconButton small label={`Move ${task.title} down`} disabled={i === tasks.length - 1} onClick={() => move(i, 1)}>
                  <ArrowDown />
                </IconButton>
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
