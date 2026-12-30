"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type ScheduledTask = { id: string; title: string; /** Units of usage it needs. */ size: number; tone?: Tone }

export function ScheduledRuns({
  tasks,
  days = ["Mon", "Tue", "Wed", "Thu", "Fri"],
  /** Sessions per day. */ sessions = 2,
  /** Units one session allows. */ limit,
  className,
}: {
  tasks: ScheduledTask[]
  days?: string[]
  sessions?: number
  limit: number
  className?: string
}) {
  const [over, setOver] = React.useState<string>()
  const order: Tone[] = ["blue", "violet", "green", "amber", "red"]
  const slots: { free: number; parts: { task: ScheduledTask; size: number; part?: string }[] }[] = Array.from(
    { length: days.length * sessions },
    () => ({ free: limit, parts: [] })
  )
  let late = 0
  for (const task of tasks.toSorted((a, b) => b.size - a.size)) {
    const whole = slots.find((slot) => slot.free >= task.size)
    if (whole) {
      whole.parts.push({ task, size: task.size })
      whole.free -= task.size
      continue
    }
    let left = task.size
    const pieces = slots.filter((slot) => slot.free > 0)
    const used = pieces.filter((slot) => {
      if (left <= 0) return false
      const size = Math.min(slot.free, left)
      slot.parts.push({ task, size })
      slot.free -= size
      left -= size
      return true
    })
    used.forEach((slot, i) => {
      slot.parts.at(-1)!.part = `${i + 1}/${used.length}`
    })
    late += left
  }
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}>
        {days.map((day, d) => (
          <div key={day}>
            <h3 className="mb-2 text-center text-xs font-medium text-muted-foreground">{day}</h3>
            <div className="space-y-2">
              {slots.slice(d * sessions, (d + 1) * sessions).map((slot, s) => (
                <ul
                  key={s}
                  aria-label={`${day}, session ${s + 1}`}
                  className="flex h-32 flex-col gap-1 rounded-xl bg-muted/60 p-1"
                  onMouseLeave={() => setOver(undefined)}
                >
                  {slot.parts.map((part) => (
                    <li
                      key={part.task.id}
                      onMouseEnter={() => setOver(part.task.id)}
                      title={`${part.task.title}, ${part.size} units`}
                      style={{ flexGrow: part.size, flexBasis: 0 }}
                      className={cn(
                        "min-h-5 overflow-hidden rounded-lg px-2 py-1 text-xs font-medium transition-opacity",
                        tones[part.task.tone ?? order[tasks.indexOf(part.task) % 5]].soft,
                        over && over !== part.task.id && "opacity-35"
                      )}
                    >
                      <span className="block truncate">{part.task.title}</span>
                      {part.part && <span className="opacity-70">Part {part.part}</span>}
                    </li>
                  ))}
                  {slot.free > 0 && <li style={{ flexGrow: slot.free, flexBasis: 0 }} aria-label={`${slot.free} units free`} />}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Each box is one session of {limit} units. {late > 0 ? `${late} units do not fit this week.` : "Everything fits this week."}
      </p>
    </div>
  )
}
