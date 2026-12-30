"use client"

import * as React from "react"
import {
  CalendarDays,
  ChevronDown,
  Circle,
  CircleCheck,
  CircleDashed,
  CircleDot,
  Contrast,
  Ellipsis,
  ListTree,
  MessageSquare,
  Paperclip,
} from "lucide-react"

import { AvatarStack } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { Checkbox } from "@/components/swank/checkbox"
import { DropdownMenu, type MenuItem } from "@/components/swank/dropdown-menu"
import { cn } from "@/lib/utils"

export type Subtask = { id: string; label: string; done: boolean }
export type TaskState = keyof typeof states
export type TaskCardProps = {
  title: string
  description?: string
  state: TaskState
  priority?: "Low" | "Medium" | "High"
  due?: string
  people?: string[]
  comments?: number
  files?: number
  subtasks?: Subtask[]
  onSubtask?: (id: string, done: boolean) => void
  /** Makes the title a button. */
  onOpen?: () => void
  /** Rows for the menu in the corner. */
  menu?: MenuItem[]
  className?: string
}

const states = {
  "To do": { tone: "gray", icon: Circle },
  Planning: { tone: "gray", icon: CircleDashed },
  "In progress": { tone: "blue", icon: Contrast },
  "In review": { tone: "amber", icon: CircleDot },
  Done: { tone: "green", icon: CircleCheck },
} as const

/** It has no frame of its own, so it fits in a board, a list or your own card. */
export function TaskCard({
  title,
  description,
  state,
  priority,
  due,
  people = [],
  comments,
  files,
  subtasks = [],
  onSubtask,
  onOpen,
  menu,
  className,
}: TaskCardProps) {
  const [open, setOpen] = React.useState(false)
  const Icon = states[state].icon
  const done = subtasks.filter((task) => task.done).length
  return (
    <article className={cn("text-[13px]", className)}>
      <div className="flex min-h-7 items-center gap-1.5">
        <Badge tone={states[state].tone}>
          <Icon aria-hidden className="size-3" />
          {state}
        </Badge>
        {priority && <Badge>{priority}</Badge>}
        {menu && (
          <DropdownMenu
            label={`Options for ${title}`}
            placement="bottom-end"
            trigger={<Ellipsis />}
            triggerProps={{ variant: "ghost", size: "icon-sm", "aria-label": `Options for ${title}`, className: "-mr-1.5 ml-auto" }}
            items={menu}
          />
        )}
      </div>
      <h4 className="mt-2 leading-5 font-medium">
        {onOpen ? (
          <button
            type="button"
            onClick={onOpen}
            className="rounded-sm text-left outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
          >
            {title}
          </button>
        ) : (
          title
        )}
      </h4>
      {description && <p className="mt-1 line-clamp-2 text-xs leading-[1.125rem] text-muted-foreground">{description}</p>}
      {due && (
        <p className="mt-2.5 flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarDays aria-hidden className="size-3.5" />
          {due}
        </p>
      )}
      {subtasks.length > 0 && (
        <>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="mt-1.5 flex items-center gap-1.5 rounded-sm text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ListTree aria-hidden className="size-3.5" />
            {subtasks.length} steps
            <span className="tabular-nums">
              {done}/{subtasks.length}
            </span>
            <ChevronDown aria-hidden className={cn("size-3 transition-[rotate]", open && "rotate-180")} />
          </button>
          {open && (
            <ul className="mt-2 space-y-1.5">
              {subtasks.map((task) => (
                <li key={task.id}>
                  <Checkbox
                    label={<span className={cn("text-xs font-normal", task.done && "text-muted-foreground line-through")}>{task.label}</span>}
                    checked={task.done}
                    onCheckedChange={(value) => onSubtask?.(task.id, value)}
                  />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      <footer className="mt-3 flex min-h-6 items-center gap-3 border-t border-border/70 pt-2.5 text-xs text-muted-foreground tabular-nums [&_svg]:size-3.5">
        {people.length > 0 ? <AvatarStack names={people} max={3} size="size-6 text-[9px]" /> : <span>Nobody yet</span>}
        <span className="ml-auto flex gap-3">
          {comments !== undefined && (
            <span className="flex items-center gap-1">
              <MessageSquare aria-hidden />
              <span className="sr-only">Comments</span>
              {comments}
            </span>
          )}
          {files !== undefined && (
            <span className="flex items-center gap-1">
              <Paperclip aria-hidden />
              <span className="sr-only">Files</span>
              {files}
            </span>
          )}
        </span>
      </footer>
    </article>
  )
}
