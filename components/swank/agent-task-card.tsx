"use client"

import * as React from "react"
import { Check, ChevronDown, CircleDashed, RotateCw, X } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { Collapse } from "@/components/swank/collapse"
import { clock, ElapsedTime } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type AgentSubtask = { label: string; agent: string; state: "done" | "running" | "waiting" | "failed"; seconds?: number; tries?: number }

export function AgentTaskCard({
  title,
  subtasks,
  defaultOpen = true,
  className,
}: {
  title: string
  subtasks: AgentSubtask[]
  defaultOpen?: boolean
  className?: string
}) {
  const [open, setOpen] = React.useState(defaultOpen)
  const done = subtasks.filter((task) => task.state === "done").length
  const current = subtasks.find((task) => task.state === "running")
  return (
    <div className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 rounded-2xl p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold">{title}</span>
          <span className="block truncate text-muted-foreground">
            {current ? (
              <ShimmerText>
                {current.agent}: {current.label}
              </ShimmerText>
            ) : (
              `${done} of ${subtasks.length} done`
            )}
          </span>
        </span>
        <span className="flex -space-x-1">
          {[...new Set(subtasks.map((task) => task.agent))].map((name) => (
            <AgentMark key={name} tile name={name} className="size-6 rounded-md bg-card ring-2 ring-card" />
          ))}
        </span>
        <span className="text-xs text-muted-foreground tabular-nums">
          {done}/{subtasks.length}
        </span>
        <ChevronDown aria-hidden className={cn("size-4 text-muted-foreground transition-[rotate]", open && "rotate-180")} />
      </button>
      <Collapse open={open}>
        <ul className="pr-4 pb-3 pl-6">
          {subtasks.map((task, i) => (
            <li key={task.label} className="relative flex min-h-9 items-center gap-2.5 pl-6">
              <span aria-hidden className={cn("absolute top-0 left-0 w-4 rounded-bl-lg border-b border-l border-border", "h-1/2")} />
              {i < subtasks.length - 1 && <span aria-hidden className="absolute inset-y-0 left-0 border-l border-border" />}
              <AgentMark name={task.agent} working={task.state === "running"} className="size-3.5" />
              <span className={cn("min-w-0 flex-1 truncate", task.state === "waiting" && "text-muted-foreground")}>{task.label}</span>
              {task.tries && task.tries > 1 && (
                <Badge tone="amber">
                  <RotateCw />
                  Try {task.tries}
                </Badge>
              )}
              <span className="w-10 text-right text-xs text-muted-foreground tabular-nums">
                {task.state === "running" ? <ElapsedTime from={task.seconds} /> : task.seconds ? clock(task.seconds) : ""}
              </span>
              {task.state === "done" ? (
                <Check aria-label="Done" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : task.state === "running" ? (
                <Spinner label="Running" className="size-3.5 text-blue-600 dark:text-blue-400" />
              ) : task.state === "failed" ? (
                <X aria-label="Failed" className="size-3.5 text-red-600 dark:text-red-400" />
              ) : (
                <CircleDashed aria-label="Waiting" className="size-3.5 text-muted-foreground" />
              )}
            </li>
          ))}
        </ul>
      </Collapse>
    </div>
  )
}
