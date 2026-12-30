"use client"

import { Check, GitBranch, X } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankAvatar } from "@/components/swank/avatar"
import { Card } from "@/components/swank/card"
import { IconButton } from "@/components/swank/icon-button"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type QueueChange = {
  id: string
  title: string
  author: string
  agent?: boolean
  state: "testing" | "passed" | "failed" | "waiting"
  /** 0 to 1 */ progress?: number
  note?: string
}

export function ReleaseLine({
  branch,
  changes,
  onRemove,
  className,
}: {
  branch: string
  changes: QueueChange[]
  onRemove?: (id: string) => void
  className?: string
}) {
  return (
    <Card
      className={className}
      title="Merge queue"
      action={
        <span className="flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 font-mono text-xs">
          <GitBranch aria-hidden className="size-3" />
          {branch}
        </span>
      }
    >
      <ol>
        {changes.map((change) => (
          <li
            key={change.id}
            className={cn(
              "group/q relative flex items-start gap-3 py-2.5 transition-opacity before:absolute before:top-5 before:-bottom-5 before:left-[9px] before:w-px before:bg-border last:before:hidden",
              change.state === "failed" && "opacity-70"
            )}
          >
            <span className="relative z-10 mt-0.5 flex size-[19px] shrink-0 items-center justify-center rounded-full bg-card">
              {change.state === "testing" ? (
                <Spinner className="size-4 text-brand-600 dark:text-brand-400" />
              ) : change.state === "waiting" ? (
                <span role="img" aria-label="Waiting" className="size-2.5 rounded-full border-2 border-foreground/25 bg-card" />
              ) : (
                <span
                  className={cn(
                    "flex size-4.5 items-center justify-center rounded-full text-white [&_svg]:size-3",
                    change.state === "passed" ? "bg-emerald-600" : "bg-red-600"
                  )}
                >
                  {change.state === "passed" ? <Check aria-label="Passed" /> : <X aria-label="Failed" />}
                </span>
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className={cn("truncate font-medium", change.state === "failed" && "line-through decoration-foreground/40")}>{change.title}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                {change.agent ? (
                  <AgentMark name={change.author} className="size-3" />
                ) : (
                  <SwankAvatar name={change.author} className="size-3.5 text-[6px]" />
                )}
                {change.author}
                {change.note && <span>, {change.note}</span>}
              </p>
              {change.state === "testing" && (
                <span aria-hidden className="mt-2 block h-1 overflow-hidden rounded-full bg-foreground/8">
                  <span
                    className="block h-full rounded-full bg-brand-600 transition-[width] duration-300 dark:bg-brand-500"
                    style={{ width: `${(change.progress ?? 0) * 100}%` }}
                  />
                </span>
              )}
            </div>
            {onRemove && (
              <IconButton
                small
                label={`Remove ${change.title}`}
                onClick={() => onRemove(change.id)}
                className="opacity-0 group-hover/q:opacity-100 focus-visible:opacity-100"
              >
                <X />
              </IconButton>
            )}
          </li>
        ))}
      </ol>
      {changes.length === 0 && <p className="py-6 text-center text-muted-foreground">Nothing is waiting</p>}
    </Card>
  )
}
