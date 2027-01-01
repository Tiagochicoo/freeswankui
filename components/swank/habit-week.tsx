"use client"

import * as React from "react"
import { Check, Flame, Repeat } from "lucide-react"

import { cn } from "@/lib/utils"

export type Habit = {
  id: string
  name: string
  icon?: React.ReactNode
  /** How many days a week is enough. */
  goal: number
  /** Seven entries, Monday first. */
  days: boolean[]
  /** Weeks in a row that the goal was reached, before this one. */
  streak?: number
}

export type HabitWeekProps = {
  habits: Habit[]
  onHabitsChange: (habits: Habit[]) => void
  /** Today's place in the week, where Monday is 0. Later days can't be ticked. */
  today: number
  title?: string
  className?: string
}

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

export function HabitWeek({ habits, onHabitsChange, today, title = "This week", className }: HabitWeekProps) {
  const count = (habit: Habit) => habit.days.filter(Boolean).length
  const reached = habits.filter((habit) => count(habit) >= habit.goal).length
  const toggle = (habit: Habit, day: number) =>
    onHabitsChange(habits.map((one) => (one.id === habit.id ? { ...one, days: one.days.map((done, i) => (i === day ? !done : done)) } : one)))
  return (
    <section aria-label={title} className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-base font-semibold tracking-[-0.015em]">{title}</h3>
        <p role="status" className="text-muted-foreground tabular-nums">
          {reached} of {habits.length} goals reached
        </p>
      </div>
      <ul className="mt-4 space-y-5">
        {habits.map((habit) => {
          const done = count(habit)
          const full = done >= habit.goal
          const streak = (habit.streak ?? 0) + Number(full)
          return (
            <li key={habit.id}>
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 [&_svg]:size-4",
                    full ? "bg-brand-600 text-white dark:bg-brand-500" : "bg-foreground/7 text-foreground/70"
                  )}
                >
                  {habit.icon ?? <Repeat />}
                </span>
                <div className="min-w-0 flex-1">
                  <h4 className="truncate font-semibold">{habit.name}</h4>
                  <p className="text-xs text-muted-foreground tabular-nums">{full ? "Goal reached" : `${habit.goal - done} more to go`}</p>
                </div>
                {streak > 1 && (
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 text-xs font-semibold tabular-nums transition-colors",
                      full ? "text-orange-700 dark:text-orange-400" : "text-muted-foreground"
                    )}
                  >
                    <Flame aria-hidden className={cn("size-3.5", full && "fill-orange-400/50")} />
                    {streak} weeks
                  </span>
                )}
              </div>
              <div role="group" aria-label={habit.name} className="mt-2.5 grid grid-cols-7 gap-1.5">
                {habit.days.map((on, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={on}
                    aria-label={`${weekdays[i]}${i === today ? ", today" : ""}`}
                    disabled={i > today}
                    onClick={() => toggle(habit, i)}
                    className={cn(
                      "relative flex h-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg text-xs font-medium outline-none transition-[scale,box-shadow,background-color,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-92 disabled:cursor-default disabled:opacity-45 disabled:active:scale-100 motion-reduce:transition-none",
                      on ? "text-white" : "bg-foreground/[0.055] text-muted-foreground enabled:hover:bg-foreground/10 dark:bg-white/8",
                      i === today && !on && "ring-2 ring-brand-500/60 ring-inset"
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-0 rounded-lg bg-brand-600 bg-linear-to-b from-white/14 to-transparent transition-[scale,opacity] duration-300 ease-[cubic-bezier(0.2,1.4,0.4,1)] motion-reduce:transition-none dark:bg-brand-500",
                        on ? "scale-100 opacity-100" : "scale-40 opacity-0"
                      )}
                    />
                    <span className="relative">{on ? <Check aria-hidden strokeWidth={3} className="size-4" /> : weekdays[i].slice(0, 2)}</span>
                  </button>
                ))}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
