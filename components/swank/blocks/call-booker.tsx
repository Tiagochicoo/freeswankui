"use client"

import * as React from "react"
import { CalendarCheck, Globe, Video } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { TextField } from "@/components/swank/text-field"
import { cn } from "@/lib/utils"

export type BookableDay = { date: Date; /** Free start times in minutes after midnight. */ slots: number[] }

export function CallBooker({
  person,
  title,
  text,
  lengths,
  days,
  onBook,
  className,
}: {
  person: string
  title: string
  text: string
  /** In minutes. */ lengths: number[]
  days: BookableDay[]
  onBook?: (booking: { date: Date; at: number; length: number; name: string; email: string }) => Promise<void> | void
  className?: string
}) {
  const [length, setLength] = React.useState(lengths[0])
  const [day, setDay] = React.useState(() =>
    Math.max(
      0,
      days.findIndex((item) => item.slots.length)
    )
  )
  const [at, setAt] = React.useState<number>()
  const [form, setForm] = React.useState({ name: "", email: "" })
  const [state, setState] = React.useState<"open" | "busy" | "done">("open")
  const time = (value: number) => `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`
  const long = days[day].date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
  const free = days[day].slots.filter((slot, _, all) => length <= 30 || all.includes(slot + 30))
  const chosen = at !== undefined && free.includes(at) ? at : undefined
  return (
    <section className={cn("mx-auto w-full max-w-5xl px-5 py-14 text-sm", className)}>
      <div className="grid overflow-hidden rounded-4xl bg-card shadow-xs ring-1 ring-border/70 md:grid-cols-[1fr_1.5fr]">
        <div className="border-border/70 p-7 max-md:border-b sm:p-9 md:border-r">
          <SwankAvatar name={person} className="size-14 text-lg" />
          <h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">{title}</h2>
          <p className="mt-2 leading-6.5 text-muted-foreground">{text}</p>
          <div className="mt-6 flex w-fit">
            <SegmentedControl
              label="Length"
              options={lengths.map((item) => `${item} min`)}
              value={`${length} min`}
              onValueChange={(value) => setLength(parseInt(value))}
            />
          </div>
          <ul className="mt-6 space-y-2.5 text-muted-foreground">
            <li className="flex items-center gap-2.5">
              <Video aria-hidden className="size-4" />
              Video link comes by mail
            </li>
            <li className="flex items-center gap-2.5">
              <Globe aria-hidden className="size-4" />
              Times are in your own time zone
            </li>
          </ul>
        </div>
        {state === "done" && chosen !== undefined ? (
          <div
            role="status"
            className="flex min-h-96 flex-col items-center justify-center p-8 text-center transition-opacity duration-400 starting:opacity-0"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-emerald-600 text-white">
              <CalendarCheck aria-hidden className="size-6.5" />
            </span>
            <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em]">See you {long}</h3>
            <p className="mt-1.5 text-muted-foreground tabular-nums">
              {time(chosen)} to {time(chosen + length)}. An invite is on its way to {form.email}.
            </p>
            <SwankButton
              className="mt-6"
              onClick={() => {
                setState("open")
                setAt(undefined)
              }}
            >
              Pick another time
            </SwankButton>
          </div>
        ) : (
          <div className="min-h-96 p-7 sm:p-9">
            <div role="radiogroup" aria-label="Day" className="grid grid-cols-5 gap-2">
              {days.map((item, i) => {
                const none = !item.slots.length
                return (
                  <button
                    key={+item.date}
                    type="button"
                    role="radio"
                    aria-checked={day === i}
                    disabled={none}
                    aria-label={`${item.date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}${none ? ", nothing free" : ""}`}
                    onClick={() => {
                      setDay(i)
                      setAt(undefined)
                    }}
                    className="flex flex-col items-center rounded-2xl py-2.5 transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-35 aria-checked:bg-foreground aria-checked:text-background"
                  >
                    <span className="text-xs opacity-70">{item.date.toLocaleDateString("en-US", { weekday: "short" })}</span>
                    <span className="text-lg font-semibold tabular-nums">{item.date.getDate()}</span>
                  </button>
                )
              })}
            </div>
            <p className="mt-6 mb-3 font-medium">{long}</p>
            <div role="radiogroup" aria-label="Time" className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {free.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  role="radio"
                  aria-checked={chosen === slot}
                  onClick={() => setAt(slot)}
                  className="h-10 rounded-xl font-medium tabular-nums ring-1 ring-border transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-checked:bg-brand-600 aria-checked:text-white aria-checked:ring-brand-600 dark:aria-checked:bg-brand-500"
                >
                  {time(slot)}
                </button>
              ))}
            </div>
            {free.length === 0 && <p className="text-muted-foreground">No gap of {length} minutes that day. Try a shorter call.</p>}
            <Collapse open={chosen !== undefined}>
              <form
                className="px-0.5 pt-6 pb-0.5"
                onSubmit={async (event) => {
                  event.preventDefault()
                  if (chosen === undefined) return
                  setState("busy")
                  await onBook?.({ date: days[day].date, at: chosen, length, ...form })
                  setState("done")
                }}
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <TextField required label="Your name" autoComplete="name" value={form.name} onValueChange={(name) => setForm({ ...form, name })} />
                  <TextField
                    required
                    label="Email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onValueChange={(email) => setForm({ ...form, email })}
                  />
                </div>
                <SwankButton type="submit" variant="primary" size="lg" loading={state === "busy"} className="mt-4 h-11 w-full">
                  {chosen === undefined ? "Book" : `Book ${time(chosen)} to ${time(chosen + length)}`}
                </SwankButton>
              </form>
            </Collapse>
          </div>
        )}
      </div>
    </section>
  )
}
