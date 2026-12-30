"use client"

import * as React from "react"
import { Check, RotateCw } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Badge } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type InboxTask = {
  id: string
  agent: string
  title: string
  state: "Needs you" | "Working" | "Failed" | "Done"
  when: string
  note: string
  steps: string[]
}
const inboxTone = { "Needs you": "amber", Working: "blue", Failed: "red", Done: "green" } as const

export function JobList({
  tasks,
  onAction,
  className,
}: {
  tasks: InboxTask[]
  onAction: (id: string, action: "approve" | "reject" | "retry" | "open") => void
  className?: string
}) {
  const [tab, setTab] = React.useState<"All" | InboxTask["state"]>("All")
  const [open, setOpen] = React.useState<string | undefined>(tasks[0]?.id)
  const shown = tasks.filter((task) => tab === "All" || task.state === tab)
  return (
    <section
      aria-label="Agent inbox"
      className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <div className="flex items-center justify-between gap-3 overflow-x-auto border-b border-border/70 px-4 py-2.5">
        <h3 className="font-semibold max-sm:sr-only">Inbox</h3>
        <SegmentedControl label="Show" options={["All", "Needs you", "Working", "Failed", "Done"]} value={tab} onValueChange={setTab} />
      </div>
      <ul className="divide-y divide-border/70">
        {shown.map((task) => (
          <li key={task.id}>
            <button
              type="button"
              aria-expanded={open === task.id}
              onClick={() => setOpen(open === task.id ? undefined : task.id)}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left outline-none hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            >
              <AgentMark tile name={task.agent} working={task.state === "Working"} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{task.title}</span>
                <span className="block truncate text-xs text-muted-foreground">
                  {task.agent}, {task.note}
                </span>
              </span>
              <Badge appearance="outline" tone={inboxTone[task.state]} dot={task.state === "Working" ? "live" : true}>
                {task.state}
              </Badge>
              <span className="w-14 text-right text-xs text-muted-foreground max-sm:hidden">{task.when}</span>
            </button>
            <Collapse open={open === task.id}>
              <div className="flex flex-wrap items-end justify-between gap-3 pr-4 pb-4 pl-14">
                <ol className="space-y-1 text-muted-foreground">
                  {task.steps.map((step) => (
                    <li key={step} className="flex items-center gap-2">
                      <Check aria-hidden className="size-3" />
                      {step}
                    </li>
                  ))}
                </ol>
                <span className="flex gap-2">
                  {task.state === "Needs you" ? (
                    <>
                      <SwankButton size="sm" onClick={() => onAction(task.id, "reject")}>
                        Reject
                      </SwankButton>
                      <SwankButton size="sm" variant="primary" onClick={() => onAction(task.id, "approve")}>
                        Approve
                      </SwankButton>
                    </>
                  ) : task.state === "Failed" ? (
                    <SwankButton size="sm" onClick={() => onAction(task.id, "retry")}>
                      <RotateCw />
                      Retry
                    </SwankButton>
                  ) : (
                    <SwankButton size="sm" onClick={() => onAction(task.id, "open")}>
                      Open
                    </SwankButton>
                  )}
                </span>
              </div>
            </Collapse>
          </li>
        ))}
        {shown.length === 0 && <li className="py-10 text-center text-muted-foreground">Nothing here right now.</li>}
      </ul>
    </section>
  )
}
