"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type ScheduledTask = { id: string; title: string; /** Units of usage it needs. */ size: number; tone?: Tone }

export function WeekSlots({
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
    <div className={cn("@container w-full text-[13px]", className)}>
      {/* In a narrow space each day is a row, with its sessions side by side. */}
      <div className="grid gap-2 @xl:grid-cols-(--days)" style={{ "--days": `repeat(${days.length}, minmax(0, 1fr))` } as React.CSSProperties}>
        {days.map((day, d) => (
          <div key={day} className="flex items-center gap-2 @xl:block">
            <h3 className="w-8 shrink-0 text-xs font-medium text-muted-foreground @xl:mb-2 @xl:w-auto @xl:text-center">{day}</h3>
            <div className="grid min-w-0 flex-1 auto-cols-fr grid-flow-col gap-2 @xl:grid-flow-row">
              {slots.slice(d * sessions, (d + 1) * sessions).map((slot, s) => (
                <ul
                  key={s}
                  aria-label={`${day}, session ${s + 1}`}
                  className="flex h-24 min-w-0 flex-col gap-1 @xl:h-34 rounded-2xl bg-muted/50 p-1 ring-1 ring-border/50"
                  onMouseLeave={() => setOver(undefined)}
                >
                  {slot.parts.map((part) => (
                    <li
                      key={part.task.id}
                      onMouseEnter={() => setOver(part.task.id)}
                      title={`${part.task.title}, ${part.size} units`}
                      style={{ flexGrow: part.size, flexBasis: 0 }}
                      className={cn(
                        "min-h-6 overflow-hidden rounded-xl px-2.5 py-1 text-xs @xl:py-1.5 leading-4 font-medium transition-opacity",
                        tones[part.task.tone ?? order[tasks.indexOf(part.task) % 5]].soft,
                        over && over !== part.task.id && "opacity-40"
                      )}
                    >
                      <span className={part.size >= limit * 0.4 ? cn("text-balance @xl:line-clamp-2", part.size < limit * 0.7 ? "line-clamp-1" : "line-clamp-2") : "block truncate"}>{part.task.title}</span>
                      {part.part && <span className="mt-0.5 block font-normal opacity-85">Part {part.part}</span>}
                    </li>
                  ))}
                  {slot.free > 0 && (
                    <li style={{ flexGrow: slot.free, flexBasis: 0 }} className="flex items-center justify-center overflow-hidden text-xs text-muted-foreground tabular-nums">
                      {slot.free === limit ? "Free" : slot.free >= limit * 0.2 && `${slot.free} free`}
                    </li>
                  )}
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
