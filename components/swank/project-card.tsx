"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { Badge } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type ProjectTask = { id: string; label: string; who: string; done?: boolean }
const projectStates = { "On track": "green", "At risk": "amber", Paused: "gray", Done: "blue" } as const
export type ProjectState = keyof typeof projectStates

export function ProjectCard({
  name,
  due,
  tasks,
  status,
  onStatusChange,
  onToggle,
  defaultOpen = false,
  className,
}: {
  name: string
  due: string
  tasks: ProjectTask[]
  status: ProjectState
  onStatusChange: (status: ProjectState) => void
  onToggle: (id: string) => void
  defaultOpen?: boolean
  className?: string
}) {
  const [open, setOpen] = React.useState(defaultOpen)
  const [who, setWho] = React.useState<string>()
  const people = [...new Set(tasks.map((task) => task.who))]
  const done = tasks.filter((task) => task.done).length
  const turn = 2 * Math.PI * 14
  return (
    <section className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-center gap-3 p-4">
        <svg role="img" aria-label={`${done} of ${tasks.length} tasks done`} viewBox="0 0 34 34" className="size-9 shrink-0 -rotate-90">
          {!tasks.length && <circle cx="17" cy="17" r="14" fill="none" strokeWidth="4" className="stroke-foreground/12" />}
          {tasks.map((task, i) => (
            <circle
              key={task.id}
              cx="17"
              cy="17"
              r="14"
              fill="none"
              strokeWidth="4"
              strokeDasharray={tasks.length > 1 ? `${Math.max(1, turn / tasks.length - 3)} ${turn}` : undefined}
              strokeDashoffset={(-turn * i) / tasks.length}
              className={cn(
                "transition-[stroke]",
                task.done ? "stroke-brand-600 dark:stroke-brand-500" : "stroke-foreground/12",
                who && task.who !== who && "opacity-30"
              )}
            />
          ))}
        </svg>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-medium">{name}</h3>
          <p className="text-muted-foreground">
            {done} of {tasks.length} done, due {due}
          </p>
        </div>
        <DropdownMenu
          label="Project status"
          placement="bottom-end"
          trigger={
            <Badge appearance="outline" tone={projectStates[status]}>
              {status}
            </Badge>
          }
          triggerProps={{ variant: "ghost", size: "sm", className: "px-0.5" }}
          items={(Object.keys(projectStates) as ProjectState[]).map((label) => ({
            label,
            checked: label === status,
            onSelect: () => onStatusChange(label),
          }))}
        />
        <SwankButton
          variant="ghost"
          size="icon-sm"
          aria-expanded={open}
          aria-label={open ? "Hide tasks" : "Show tasks"}
          onClick={() => setOpen(!open)}
        >
          <ChevronDown className={cn("transition-[rotate]", open && "rotate-180")} />
        </SwankButton>
      </div>
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div inert={!open} className="overflow-hidden">
          <div className="border-t border-border/70 p-4">
            {!tasks.length && <p className="text-muted-foreground">No tasks yet</p>}
            <div role="group" aria-label="Filter by person" className="mb-3 empty:hidden flex gap-1.5">
              {people.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={who === name}
                  aria-label={name}
                  title={name}
                  onClick={() => setWho(who === name ? undefined : name)}
                  className={cn(
                    "rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-brand-500",
                    who && who !== name && "opacity-40"
                  )}
                >
                  <SwankAvatar name={name} />
                </button>
              ))}
            </div>
            <div className="space-y-2.5">
              {tasks
                .filter((task) => !who || task.who === who)
                .map((task) => (
                  <Checkbox
                    key={task.id}
                    label={<span className={cn("font-normal", task.done && "text-muted-foreground line-through")}>{task.label}</span>}
                    checked={Boolean(task.done)}
                    onCheckedChange={() => onToggle(task.id)}
                  />
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
