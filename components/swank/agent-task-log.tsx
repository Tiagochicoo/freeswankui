"use client"

import * as React from "react"
import { ChevronRight } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type LoggedTask = { id: string; agent: string; title: string; log: string; working?: boolean }

export function AgentTaskLog({ title, tasks, className }: { title: string; tasks: LoggedTask[]; className?: string }) {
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
                <AgentMark name={task.agent} working={task.working} className="size-3.5" />
                {task.title}
              </p>
              <p key={task.log} className="mt-2 flex gap-1.5 truncate rounded-md bg-muted/70 px-2 py-1 font-mono text-[11px] text-muted-foreground">
                <span aria-hidden>›</span>
                <span className="truncate transition-[opacity,translate] duration-300 starting:translate-y-2 starting:opacity-0">{task.log}</span>
              </p>
            </li>
          ))}
        </ul>
      </Collapse>
    </section>
  )
}
