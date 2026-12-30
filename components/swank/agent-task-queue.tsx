"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, ChevronsDownUp, ChevronsUpDown } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type QueuedTask = { id: string; title: string; minutes: number }
export type AgentTaskQueueProps = {
  agent: string
  /** The first one is being worked on and stays first. */
  tasks: QueuedTask[]
  onTasksChange: (tasks: QueuedTask[]) => void
  defaultOpen?: boolean
  className?: string
}

export function AgentTaskQueue({ agent, tasks, onTasksChange, defaultOpen = false, className }: AgentTaskQueueProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const [moved, setMoved] = React.useState("")
  const [row, gap] = [52, 6]
  const move = (i: number, by: number) => {
    const to = i + by
    if (to < 1 || to >= tasks.length) return
    const next = [...tasks]
    next.splice(to, 0, ...next.splice(i, 1))
    onTasksChange(next)
    setMoved(`${tasks[i].title} is now number ${to + 1}`)
  }
  return (
    <section aria-label={`Queue of ${agent}`} className={cn("w-full text-[13px]", className)}>
      <div className="mb-3 flex items-center gap-2.5">
        <AgentMark tile name={agent} working={tasks.length > 0} />
        <div className="min-w-0 flex-1">
          <h3 className="leading-4.5 font-semibold">{agent}</h3>
          <p className="text-xs text-muted-foreground tabular-nums">
            {tasks.length > 0 ? `${tasks.length} jobs, ${tasks.reduce((sum, task) => sum + task.minutes, 0)} min` : "Nothing to do"}
          </p>
        </div>
        {tasks.length > 1 && (
          <SwankButton size="sm" variant="ghost" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <ChevronsDownUp /> : <ChevronsUpDown />}
            {open ? "Stack" : "Show all"}
          </SwankButton>
        )}
      </div>
      <ol
        className="relative transition-[height] duration-400 ease-[cubic-bezier(.3,1.15,.4,1)] motion-reduce:transition-none"
        style={{ height: tasks.length === 0 ? 0 : open ? tasks.length * (row + gap) - gap : row + Math.min(tasks.length - 1, 2) * 8 }}
      >
        {/* Kept in one order in the page, so a row that moves keeps the focus and slides. */}
        {tasks
          .toSorted((a, b) => (a.id < b.id ? -1 : 1))
          .map((task) => {
            const i = tasks.indexOf(task)
            const wait = tasks.slice(0, i).reduce((sum, other) => sum + other.minutes, 0)
            const covered = !open && i > 0
            return (
              <li
                key={task.id}
                aria-posinset={i + 1}
                aria-setsize={tasks.length}
                inert={covered}
                className={cn(
                  "group absolute inset-x-0 top-0 flex items-center gap-3 rounded-xl bg-card px-3.5 shadow-xs ring-1 ring-border/70 transition-[translate,scale,opacity] duration-400 ease-[cubic-bezier(.3,1.15,.4,1)] motion-reduce:transition-none",
                  i === 0 && "shadow-sm"
                )}
                style={{
                  height: row,
                  zIndex: tasks.length - i,
                  translate: `0 ${open ? i * (row + gap) : Math.min(i, 3) * 8}px`,
                  scale: open ? "1" : `${1 - Math.min(i, 3) * 0.04}`,
                  opacity: open || i < 3 ? 1 : 0,
                }}
              >
                <span className={cn("flex w-4 justify-center text-xs text-muted-foreground tabular-nums transition-opacity", covered && "opacity-0")}>
                  {i === 0 ? <Spinner label="Working on it" className="text-blue-600 dark:text-blue-400" /> : i + 1}
                </span>
                <span className={cn("min-w-0 flex-1 transition-opacity", covered && "opacity-0")}>
                  <span className="block truncate font-medium">{i === 0 ? <ShimmerText>{task.title}</ShimmerText> : task.title}</span>
                  <span className="block text-xs text-muted-foreground tabular-nums">{i === 0 ? "Now" : `Starts in ${wait} min`}</span>
                </span>
                {open && i > 0 && (
                  <span className="flex opacity-60 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100">
                    <IconButton label={`Move ${task.title} up`} aria-disabled={i === 1} className="aria-disabled:opacity-35" onClick={() => move(i, -1)}>
                      <ArrowUp />
                    </IconButton>
                    <IconButton
                      label={`Move ${task.title} down`}
                      aria-disabled={i === tasks.length - 1}
                      className="aria-disabled:opacity-35"
                      onClick={() => move(i, 1)}
                    >
                      <ArrowDown />
                    </IconButton>
                  </span>
                )}
                <span className={cn("w-11 text-right text-xs text-muted-foreground tabular-nums transition-opacity", covered && "opacity-0")}>
                  {task.minutes} min
                </span>
              </li>
            )
          })}
      </ol>
      <span role="status" className="sr-only">
        {moved}
      </span>
    </section>
  )
}
