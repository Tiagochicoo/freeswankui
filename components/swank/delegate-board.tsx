"use client"

import * as React from "react"
import { EllipsisVertical } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { type Tone, tones } from "@/components/swank/badge"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { cn } from "@/lib/utils"

export type DelegateTask = { id: string; title: string; tag: string; tone?: Tone; agent?: string }

export function DelegateBoard({
  agents,
  tasks,
  onAssign,
  className,
}: {
  agents: { name: string; job: string; /** Tasks it can hold at once. */ capacity: number }[]
  tasks: DelegateTask[]
  onAssign: (task: string, agent: string | undefined) => void
  className?: string
}) {
  const [dragging, setDragging] = React.useState<string>()
  const [over, setOver] = React.useState<string>()
  const count = (name: string) => tasks.filter((task) => task.agent === name).length
  const card = (task: DelegateTask) => (
    <li
      key={task.id}
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData("text/plain", task.id)
        event.dataTransfer.effectAllowed = "move"
        setDragging(task.id)
      }}
      onDragEnd={() => {
        setDragging(undefined)
        setOver(undefined)
      }}
      className={cn(
        "flex cursor-grab items-center gap-2 rounded-xl bg-card py-2 pr-1.5 pl-3 shadow-xs ring-1 ring-border/70 transition-[opacity,box-shadow] hover:shadow-sm active:cursor-grabbing",
        dragging === task.id && "opacity-40"
      )}
    >
      <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", tones[task.tone ?? "gray"].solid)} />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{task.title}</span>
        <span className="block truncate text-xs text-muted-foreground">{task.tag}</span>
      </span>
      <DropdownMenu
        label={`Assign ${task.title}`}
        trigger={<EllipsisVertical />}
        triggerProps={{ variant: "ghost", size: "icon-sm", "aria-label": `Assign ${task.title}` }}
        items={[
          ...agents
            .filter((agent) => agent.name !== task.agent)
            .map((agent) => ({
              label: `Give to ${agent.name}`,
              disabled: count(agent.name) >= agent.capacity,
              onSelect: () => onAssign(task.id, agent.name),
            })),
          ...(task.agent ? [{ label: "Take back", onSelect: () => onAssign(task.id, undefined) }] : []),
        ]}
      />
    </li>
  )
  const zone = (id: string, full: boolean, drop: () => void) => ({
    onDragOver: (event: React.DragEvent) => {
      if (full) return
      event.preventDefault()
      setOver(id)
    },
    onDragLeave: (event: React.DragEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node)) setOver(undefined)
    },
    onDrop: (event: React.DragEvent) => {
      event.preventDefault()
      drop()
      setOver(undefined)
      setDragging(undefined)
    },
  })
  const open = tasks.filter((task) => !task.agent)
  return (
    <div className={cn("grid w-full gap-4 text-[13px] sm:grid-cols-[260px_1fr]", className)}>
      <section
        aria-label="Unassigned"
        {...zone("open", false, () => dragging && onAssign(dragging, undefined))}
        className={cn("rounded-2xl bg-muted/50 p-3 transition-colors", over === "open" && "bg-muted")}
      >
        <h3 className="mb-2.5 flex justify-between px-1 font-medium">
          Unassigned<span className="text-muted-foreground tabular-nums">{open.length}</span>
        </h3>
        <ul className="space-y-2">{open.map(card)}</ul>
        {open.length === 0 && <p className="px-1 py-6 text-center text-muted-foreground">Everything has an owner</p>}
      </section>
      <div className="grid content-start gap-3">
        {agents.map((agent) => {
          const held = count(agent.name)
          const full = held >= agent.capacity
          return (
            <section
              key={agent.name}
              aria-label={agent.name}
              {...zone(agent.name, full, () => dragging && onAssign(dragging, agent.name))}
              className={cn(
                "rounded-2xl bg-card p-3 shadow-xs ring-1 ring-border/70 transition-[box-shadow,opacity]",
                over === agent.name && "ring-2 ring-blue-500",
                dragging && full && "opacity-50"
              )}
            >
              <div className="flex items-center gap-2.5">
                <AgentMark tile name={agent.name} working={held > 0} />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{agent.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{agent.job}</p>
                </div>
                <span className="flex gap-1" role="img" aria-label={`${held} of ${agent.capacity} slots used`}>
                  {Array.from({ length: agent.capacity }, (_, i) => (
                    <span
                      key={i}
                      className={cn("h-4 w-1.5 rounded-full transition-colors", i < held ? tones[full ? "amber" : "blue"].solid : "bg-foreground/10")}
                    />
                  ))}
                </span>
              </div>
              {held > 0 && <ul className="mt-3 grid gap-2 lg:grid-cols-2">{tasks.filter((task) => task.agent === agent.name).map(card)}</ul>}
            </section>
          )
        })}
      </div>
    </div>
  )
}
