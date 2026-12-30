"use client"

import { Pause, Play } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { Popover } from "@/components/swank/popover"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type BackgroundTask = { id: string; agent: string; title: string; step: string; state: "running" | "paused" | "waiting" }
export type ActiveJobsProps = {
  tasks: BackgroundTask[]
  onPause: (id: string, paused: boolean) => void
  onOpen?: (id: string) => void
  className?: string
}

export function RunningTasks({ tasks, onPause, onOpen, className }: ActiveJobsProps) {
  return (
    <ul className={cn("w-80 text-[13px]", className)}>
      {tasks.map((task) => (
        <li key={task.id} className="flex items-center gap-2.5 rounded-lg px-2 py-2 hover:bg-muted/60">
          <AgentMark tile name={task.agent} working={task.state === "running"} />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{task.title}</p>
            <p className={cn("truncate text-xs", task.state === "waiting" ? tones.amber.text : "text-muted-foreground")}>
              {task.state === "running" ? <ShimmerText>{task.step}</ShimmerText> : task.state === "paused" ? "Paused" : task.step}
            </p>
          </div>
          {task.state === "waiting" ? (
            <SwankButton size="sm" onClick={() => onOpen?.(task.id)}>
              Open
            </SwankButton>
          ) : (
            <IconButton
              small
              label={`${task.state === "paused" ? "Resume" : "Pause"} ${task.title}`}
              onClick={() => onPause(task.id, task.state === "running")}
            >
              {task.state === "paused" ? <Play /> : <Pause />}
            </IconButton>
          )}
        </li>
      ))}
    </ul>
  )
}

export function ActiveJobs(props: ActiveJobsProps) {
  const running = props.tasks.filter((task) => task.state === "running").length
  const waiting = props.tasks.filter((task) => task.state === "waiting").length
  return (
    <Popover
      label="Running tasks"
      placement="bottom-end"
      className="p-1.5"
      trigger={
        <>
          {running > 0 ? <Spinner className="text-brand-600 dark:text-brand-400" /> : <Pause />}
          {running} running{waiting > 0 && <Badge tone="amber">{waiting} {waiting > 1 ? "need" : "needs"} you</Badge>}
        </>
      }
      triggerProps={{ size: "sm" }}
    >
      <RunningTasks {...props} className={undefined} />
    </Popover>
  )
}
