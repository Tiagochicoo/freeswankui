"use client"

import { ChevronRight } from "lucide-react"

import { Checkbox } from "@/components/swank/checkbox"
import { TickProgress } from "@/components/swank/tick-progress"
import { cn } from "@/lib/utils"

export type SetupGroup = { title: string; tasks: { id: string; label: string }[] }

export function SetupGuide({
  title,
  groups,
  done,
  onToggle,
  className,
}: {
  title: string
  groups: SetupGroup[]
  /** Ids of the finished tasks. */ done: string[]
  onToggle: (id: string) => void
  className?: string
}) {
  const all = groups.flatMap((group) => group.tasks)
  const percent = Math.round((all.filter((task) => done.includes(task.id)).length / all.length) * 100)
  const firstOpen = groups.findIndex((group) => !group.tasks.every((task) => done.includes(task.id)))
  return (
    <section className={cn("w-full max-w-sm overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <header className="p-4">
        <div className="mb-3 flex justify-between font-semibold">
          <h3>{title}</h3>
          <span className="tabular-nums">{percent}%</span>
        </div>
        <TickProgress value={percent} label={title} className="h-3" />
      </header>
      {groups.map((group, i) => {
        const finished = group.tasks.filter((task) => done.includes(task.id)).length
        const complete = finished === group.tasks.length
        return (
          <details key={group.title} open={i === firstOpen || undefined} name="setup-guide" className="group/g border-t border-border/70">
            <summary className="flex cursor-pointer list-none items-center gap-2.5 px-4 py-3 outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
              <ChevronRight aria-hidden className="size-3.5 text-muted-foreground transition-[rotate] group-open/g:rotate-90" />
              <span className={cn("font-medium", complete && "text-muted-foreground line-through")}>{group.title}</span>
              <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                {finished}/{group.tasks.length}
              </span>
            </summary>
            <div className="space-y-2.5 pr-4 pb-4 pl-10">
              {group.tasks.map((task) => (
                <Checkbox
                  key={task.id}
                  checked={done.includes(task.id)}
                  onCheckedChange={() => onToggle(task.id)}
                  label={<span className={cn("font-normal", done.includes(task.id) && "text-muted-foreground line-through")}>{task.label}</span>}
                />
              ))}
            </div>
          </details>
        )
      })}
    </section>
  )
}
