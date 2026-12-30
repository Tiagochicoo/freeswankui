"use client"

import { CalendarDays, Check, Flag, ListTodo, Plus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type SuggestedTask = { id: string; title: string; due?: string; urgent?: boolean }

export type TaskSuggestionsProps = {
  tasks: SuggestedTask[]
  /** Ids of the ones already added. */
  added: string[]
  onAdd: (ids: string[]) => void
  onUndo: (id: string) => void
  className?: string
}

export function TaskSuggestions({ tasks, added, onAdd, onUndo, className }: TaskSuggestionsProps) {
  const left = tasks.filter((task) => !added.includes(task.id))
  return (
    <section className={cn("w-full text-[13px]", className)}>
      <header className="mb-3 flex min-h-7 items-center gap-2">
        <ListTodo aria-hidden className="size-4 text-muted-foreground" />
        <h3 className="font-medium">Worth doing</h3>
        <span role="status" className="text-xs text-muted-foreground tabular-nums">
          {added.length} of {tasks.length} taken
        </span>
        {left.length > 1 && (
          <SwankButton size="sm" variant="ghost" className="-mr-2 ml-auto" onClick={() => onAdd(left.map((task) => task.id))}>
            Take all
          </SwankButton>
        )}
      </header>
      <ul className="space-y-2">
        {tasks.map((task) => {
          const on = added.includes(task.id)
          return (
            <li key={task.id} className={cn("rounded-xl p-3 ring-1 ring-border transition-colors", on && "bg-emerald-500/8 ring-emerald-500/25")}>
              <p className="leading-5 font-medium">{task.title}</p>
              <div className="mt-1.5 flex min-h-7 items-center gap-3 text-xs text-muted-foreground [&_svg]:size-3.5">
                {task.due && (
                  <span className="flex items-center gap-1.5">
                    <CalendarDays aria-hidden />
                    {task.due}
                  </span>
                )}
                {task.urgent && (
                  <span className="flex items-center gap-1.5 text-red-700 dark:text-red-400">
                    <Flag aria-hidden />
                    Urgent
                  </span>
                )}
                {on ? (
                  <SwankButton
                    size="sm"
                    variant="ghost"
                    aria-label={`Undo adding ${task.title}`}
                    className="ml-auto text-emerald-700 dark:text-emerald-400"
                    onClick={() => onUndo(task.id)}
                  >
                    <Check />
                    Added
                  </SwankButton>
                ) : (
                  <SwankButton size="sm" aria-label={`Add ${task.title}`} className="ml-auto" onClick={() => onAdd([task.id])}>
                    <Plus />
                    Add
                  </SwankButton>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
