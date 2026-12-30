"use client"

import * as React from "react"
import { CalendarRange, Plus, Trash2, Undo2 } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Calendar, type CalendarEvent, startOfWeek } from "@/components/swank/calendar"
import { Checkbox } from "@/components/swank/checkbox"
import { addDays } from "@/components/swank/month-grid"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Todo = { id: string; title: string; minutes: number; area: keyof typeof areas; done?: boolean }
const areas = { Deep: "violet", Admin: "gray", Meetings: "blue", Health: "green" } as const
const firstTodos: Todo[] = [
  { id: "t1", title: "Write the January letter", minutes: 90, area: "Deep" },
  { id: "t2", title: "Review the price list", minutes: 60, area: "Deep" },
  { id: "t3", title: "Pay the studio rent", minutes: 30, area: "Admin" },
  { id: "t4", title: "Book train tickets", minutes: 30, area: "Admin" },
  { id: "t5", title: "Swim", minutes: 60, area: "Health" },
]
const time = (day: number, hour: number, minutes: number) => {
  const date = addDays(startOfWeek(new Date()), day)
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate(), Math.floor(hour), (hour % 1) * 60)
  return { start, end: new Date(start.getTime() + minutes * 60000) }
}
const planned = (id: string, title: string, day: number, hour: number, minutes: number, area: keyof typeof areas): CalendarEvent => ({
  id,
  title,
  tone: areas[area],
  detail: area,
  ...time(day, hour, minutes),
})
const firstEvents = [
  planned("1", "Plan the week", 0, 9, 60, "Admin"),
  planned("2", "Team hello", 0, 11, 30, "Meetings"),
  planned("3", "Catalogue draft", 1, 9, 150, "Deep"),
  planned("4", "Lunch with Idris", 1, 12.5, 60, "Meetings"),
  planned("5", "Run", 2, 8, 60, "Health"),
  planned("6", "Supplier call", 2, 10.5, 60, "Meetings"),
  planned("7", "Photo edits", 3, 13, 120, "Deep"),
  planned("8", "Team wrap-up", 4, 15, 60, "Meetings"),
  planned("9", "Yoga", 4, 8.5, 60, "Health"),
  planned("10", "Answer mail", 0, 13.5, 90, "Admin"),
  planned("11", "Prices with Mina", 2, 13, 60, "Meetings"),
  planned("12", "Choir", 1, 19, 90, "Health"),
  planned("13", "Winter market", 5, 10, 240, "Meetings"),
  planned("14", "Invoices", 3, 9.5, 90, "Admin"),
  planned("15", "Dinner at Ana's", 4, 19, 120, "Meetings"),
]
const hours = (minutes: number) =>
  [minutes >= 60 && `${Math.floor(minutes / 60)}h`, minutes % 60 > 0 && `${minutes % 60}m`].filter(Boolean).join(" ") || "0h"
const length = (event: CalendarEvent) => (event.end.getTime() - event.start.getTime()) / 60000

export function Planner() {
  const [todos, setTodos] = React.useState(firstTodos)
  const [events, setEvents] = React.useState(firstEvents)
  const [picked, setPicked] = React.useState<string | undefined>("t1")
  const [selected, setSelected] = React.useState<string>()
  const [draft, setDraft] = React.useState("")
  const [phone, setPhone] = React.useState(false)
  React.useEffect(() => setPhone(window.matchMedia("(max-width: 48rem)").matches), [])
  const todo = todos.find((entry) => entry.id === picked)
  const event = events.find((entry) => entry.id === selected)
  const by = (area: string) => events.filter((entry) => entry.detail === area).reduce((sum, entry) => sum + length(entry), 0)
  const total = events.reduce((sum, entry) => sum + length(entry), 0)
  const place = (start: Date) => {
    if (!todo) return toast("Pick a task first", { description: "Then click the time you want it." })
    const end = new Date(start.getTime() + todo.minutes * 60000)
    const clash = events.find((entry) => entry.start < end && entry.end > start)
    if (clash) return toast("That time is taken", { description: `${clash.title} is already there.`, tone: "error" })
    setEvents([...events, { id: todo.id, title: todo.title, tone: areas[todo.area], detail: todo.area, start, end }])
    setTodos(todos.filter((entry) => entry.id !== todo.id))
    setPicked(todos.find((entry) => entry.id !== todo.id && !entry.done)?.id)
  }
  const unplan = () => {
    if (!event) return
    setEvents(events.filter((entry) => entry.id !== event.id))
    setTodos([...todos, { id: event.id, title: event.title, minutes: length(event), area: event.detail as keyof typeof areas }])
    setPicked(event.id)
    setSelected(undefined)
  }
  return (
    <div className="flex min-h-dvh flex-col bg-background text-[13px] text-foreground lg:h-dvh lg:flex-row">
      <aside
        aria-label="Tasks to plan"
        className="flex shrink-0 flex-col gap-3 lg:gap-5 border-border/70 bg-sidebar p-4 max-lg:border-b lg:w-72 lg:overflow-y-auto lg:border-r"
      >
        <header className="flex items-center gap-2">
          <span aria-hidden className="flex size-6 items-center justify-center rounded-[7px] bg-fuchsia-600 text-white">
            <CalendarRange className="size-3.5" />
          </span>
          <h1 className="text-sm font-medium">My week</h1>
          <ThemeToggle className="ml-auto" />
        </header>
        <section>
          <h2 className="mb-2 flex justify-between font-medium">
            To plan
            <span className="font-normal text-muted-foreground tabular-nums">
              {hours(todos.filter((entry) => !entry.done).reduce((sum, entry) => sum + entry.minutes, 0))}
            </span>
          </h2>
          <ul className="gap-1.5 max-lg:-mx-4 max-lg:flex max-lg:overflow-x-auto max-lg:p-0.5 max-lg:px-4 max-lg:[scrollbar-width:none] lg:space-y-1.5">
            {todos.map((entry) => (
              <li
                key={entry.id}
                className={cn(
                  "flex items-start gap-1 max-lg:w-56 max-lg:shrink-0 rounded-xl bg-card p-2.5 shadow-xs ring-1 ring-border/70",
                  entry.id === picked && !entry.done && "ring-2 ring-fuchsia-500"
                )}
              >
                <Checkbox
                  label={<span className="sr-only">Done: {entry.title}</span>}
                  checked={Boolean(entry.done)}
                  onCheckedChange={(done) => setTodos(todos.map((item) => (item.id === entry.id ? { ...item, done } : item)))}
                />
                <button
                  type="button"
                  aria-pressed={entry.id === picked}
                  disabled={entry.done}
                  onClick={() => setPicked(entry.id === picked ? undefined : entry.id)}
                  className="min-w-0 flex-1 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className={cn("block font-medium", entry.done && "text-muted-foreground line-through")}>{entry.title}</span>
                  <span className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span aria-hidden className={cn("size-1.5 rounded-full", tones[areas[entry.area]].solid)} />
                    {entry.area}, {hours(entry.minutes)}
                  </span>
                </button>
              </li>
            ))}
            {todos.length === 0 && (
              <li className="rounded-xl border border-dashed border-border p-5 text-center text-muted-foreground">Everything has a time. Nice.</li>
            )}
          </ul>
          <form
            className="mt-2 flex gap-1.5"
            onSubmit={(submit) => {
              submit.preventDefault()
              if (!draft.trim()) return
              const id = crypto.randomUUID()
              setTodos([...todos, { id, title: draft.trim(), minutes: 60, area: "Deep" }])
              setPicked(id)
              setDraft("")
            }}
          >
            <input
              aria-label="New task"
              placeholder="Add a task"
              value={draft}
              onChange={(change) => setDraft(change.target.value)}
              className="h-8 min-w-0 flex-1 rounded-lg bg-background px-2.5 pointer-coarse:h-10 pointer-coarse:text-base ring-1 ring-border outline-none focus:ring-2 focus:ring-ring dark:bg-input/30"
            />
            <SwankButton type="submit" size="icon" aria-label="Add task">
              <Plus />
            </SwankButton>
          </form>
          {todo && (
            <p role="status" className="mt-3 rounded-xl bg-fuchsia-500/10 p-3 leading-5 text-fuchsia-800 dark:text-fuchsia-300">
              {phone ? "Tap" : "Click"} a free time to plan “{todo.title}”.
            </p>
          )}
        </section>
        <section className="mt-auto max-lg:hidden">
          <h2 className="mb-3 flex justify-between font-medium">
            Planned
            <span className="tabular-nums">
              {hours(total)} <span className="font-normal text-muted-foreground">of 40h</span>
            </span>
          </h2>
          <div aria-hidden className="flex h-2 gap-0.5 overflow-hidden rounded-full bg-foreground/8">
            {(Object.keys(areas) as (keyof typeof areas)[]).map((area) => (
              <span key={area} className={cn("transition-[width]", tones[areas[area]].solid)} style={{ width: `${(by(area) / 2400) * 100}%` }} />
            ))}
          </div>
          <ul className="mt-3 space-y-1.5">
            {(Object.keys(areas) as (keyof typeof areas)[]).map((area) => (
              <li key={area} className="flex items-center gap-2">
                <span aria-hidden className={cn("size-2 rounded-full", tones[areas[area]].solid)} />
                {area}
                <span className="ml-auto text-muted-foreground tabular-nums">{hours(by(area))}</span>
              </li>
            ))}
          </ul>
        </section>
      </aside>
      <main className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
        <Calendar
          key={String(phone)}
          className="min-h-0 flex-1"
          defaultView={phone ? "Day" : "Week"}
          events={events}
          hours={[7, 22]}
          onChange={(entry, start, end) => setEvents(events.map((item) => (item.id === entry.id ? { ...item, start, end } : item)))}
          selected={selected}
          onSelect={(entry) => setSelected(entry.id === selected ? undefined : entry.id)}
          onCreate={place}
        />
        {event && (
          <div
            role="region"
            aria-label="Planned task"
            className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl bg-card p-3 pl-4 shadow-sm ring-1 ring-border"
          >
            <span aria-hidden className={cn("h-8 w-1 rounded-full", tones[event.tone ?? "gray"].solid)} />
            <div className="mr-auto">
              <p className="font-medium">{event.title}</p>
              <p className="text-muted-foreground">
                {event.start.toLocaleString("en-US", { weekday: "long", hour: "numeric", minute: "2-digit" })}, {hours(length(event))}
              </p>
            </div>
            <SwankButton onClick={unplan}>
              <Undo2 />
              Back to tasks
            </SwankButton>
            <SwankButton
              variant="danger"
              onClick={() => {
                setEvents(events.filter((entry) => entry.id !== event.id))
                setSelected(undefined)
              }}
            >
              <Trash2 />
              Delete
            </SwankButton>
          </div>
        )}
      </main>
      <Toaster />
    </div>
  )
}
