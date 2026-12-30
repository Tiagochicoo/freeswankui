"use client"

import * as React from "react"
import { Check, ChevronRight } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Collapse } from "@/components/swank/collapse"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type LoggedTask = {
  id: string
  agent: string
  title: string
  /** The newest line of output. The one before it stays in view above. */
  log: string
  working?: boolean
}

/** Two lines of output. A new one pushes the others up, and the box keeps its height. */
function LogTail({ log, working }: { log: string; working?: boolean }) {
  const [lines, setLines] = React.useState([{ id: 0, text: log }])
  const last = lines[lines.length - 1]
  if (last.text !== log) setLines([...lines.slice(-2), { id: last.id + 1, text: log }])
  return (
    <ol className="relative mt-2 h-12 overflow-hidden rounded-lg bg-muted/70 font-mono text-[11px]">
      {lines.map((line, i) => {
        const back = lines.length - 1 - i
        return (
          <li
            key={line.id}
            className={cn(
              "absolute inset-x-2.5 bottom-1.5 flex h-4.5 items-center gap-1.5 transition-[translate,opacity] duration-350 ease-out motion-safe:starting:translate-y-full motion-safe:starting:opacity-0 motion-reduce:transition-none",
              back === 0 ? "text-foreground" : "text-muted-foreground"
            )}
            style={{ translate: `0 ${(lines.length === 1 ? 1 : back) * -100}%`, opacity: back > 1 ? 0 : 1 }}
          >
            <span aria-hidden className={cn(back === 0 && working ? "text-brand-600 dark:text-brand-400" : "text-muted-foreground")}>
              ›
            </span>
            <span className="truncate">{line.text}</span>
          </li>
        )
      })}
    </ol>
  )
}

export function OutputColumn({ title, tasks, className }: { title: string; tasks: LoggedTask[]; className?: string }) {
  const [open, setOpen] = React.useState(true)
  return (
    <section aria-label={title} className={cn("w-full rounded-2xl bg-muted/50 p-2 text-[13px]", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-8 w-full items-center gap-2 rounded-lg px-2 outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ChevronRight aria-hidden className={cn("size-3.5 text-muted-foreground transition-[rotate]", open && "rotate-90")} />
        <span className="font-semibold">{title}</span>
        <span className="text-muted-foreground tabular-nums">{tasks.length}</span>
        <span className={cn("ml-auto flex gap-1.5 transition-opacity", open && "opacity-0")}>
          {tasks.map((task) => (
            <AgentMark key={task.id} name={task.agent} working={task.working} className="size-3.5" />
          ))}
        </span>
      </button>
      <Collapse open={open}>
        <ul className="space-y-2 p-0.5 pt-2">
          {tasks.map((task) => (
            <li key={task.id} className="rounded-xl bg-card p-3 shadow-xs ring-1 ring-border/70">
              <p className="flex items-center gap-2 font-medium">
                <AgentMark name={task.agent} working={task.working} />
                <span className="min-w-0 flex-1 truncate">{task.title}</span>
                {task.working ? (
                  <Spinner label="Working" className="size-3.5 text-brand-600 dark:text-brand-400" />
                ) : (
                  <Check aria-label="Done" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                )}
              </p>
              <LogTail log={task.log} working={task.working} />
            </li>
          ))}
        </ul>
      </Collapse>
    </section>
  )
}
