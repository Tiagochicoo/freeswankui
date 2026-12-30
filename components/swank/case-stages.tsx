"use client"

import { Check, Flag, Lock, Plus } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankAvatar } from "@/components/swank/avatar"
import { tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type CaseTask = {
  id: string
  label: string
  who: string
  person?: boolean
  state: "done" | "active" | "locked" | "optional"
  /** What must happen first. */ after?: string
}
export type CaseStage = { id: string; title: string; tasks: CaseTask[]; milestone: string; reached?: boolean }

export function CaseStages({
  title,
  stages,
  onStart,
  className,
}: {
  title: string
  stages: CaseStage[]
  onStart?: (task: string) => void
  className?: string
}) {
  return (
    <section aria-label={title} className={cn("w-full text-[13px]", className)}>
      <h3 className="mb-3 font-semibold">{title}</h3>
      <div className="grid gap-3 sm:auto-cols-fr sm:grid-flow-col">
        {stages.map((stage) => (
          <div key={stage.id} className="flex flex-col rounded-2xl bg-muted/50 p-3">
            <h4 className="mb-2 px-1 font-medium">{stage.title}</h4>
            <ul className="flex-1 space-y-2">
              {stage.tasks.map((task) => (
                <li
                  key={task.id}
                  className={cn(
                    "rounded-xl bg-card p-2.5 ring-1 ring-border/70",
                    task.state === "active" && "ring-2 ring-brand-500",
                    task.state === "optional" && "border border-dashed border-foreground/30 bg-transparent ring-0",
                    task.state === "locked" && "opacity-75"
                  )}
                >
                  <p className="flex items-center gap-2 font-medium">
                    {task.person ? (
                      <SwankAvatar name={task.who} className="size-4.5 text-[7px]" />
                    ) : (
                      <AgentMark name={task.who} working={task.state === "active"} className="size-3.5" />
                    )}
                    <span className="min-w-0 flex-1 truncate">{task.label}</span>
                    {task.state === "done" ? (
                      <Check aria-label="Done" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      task.state === "locked" && <Lock aria-label="Locked" className="size-3 text-muted-foreground" />
                    )}
                  </p>
                  {task.state === "optional" ? (
                    <button
                      type="button"
                      onClick={() => onStart?.(task.id)}
                      className="mt-1.5 flex items-center gap-1 rounded-sm text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Plus aria-hidden className="size-3" />
                      Add to the plan
                    </button>
                  ) : (
                    task.after && task.state === "locked" && <p className="mt-1 truncate text-xs text-muted-foreground">After: {task.after}</p>
                  )}
                </li>
              ))}
            </ul>
            <p
              className={cn(
                "mt-3 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium",
                stage.reached ? tones.green.soft : "bg-foreground/6 text-muted-foreground"
              )}
            >
              {stage.reached ? <Flag aria-hidden className="size-3.5 fill-current" /> : <Flag aria-hidden className="size-3.5" />}
              {stage.milestone}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
