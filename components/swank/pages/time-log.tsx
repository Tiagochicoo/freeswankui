"use client"

import * as React from "react"
import { ChartNoAxesColumn, Play, Receipt, Square, Timer, Users } from "lucide-react"

import { AppShell, AppSidebar, type NavSection } from "@/components/swank/app-shell"
import { SwankButton } from "@/components/swank/button"
import { Dialog } from "@/components/swank/dialog"
import { EmptyState } from "@/components/swank/empty-state"
import { IconButton } from "@/components/swank/icon-button"
import { MenuSelect } from "@/components/swank/menu-select"
import { NumberInput } from "@/components/swank/number-input"
import { Switch } from "@/components/swank/switch"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Entry = { id: string; what: string; client: string; day: number; start: number; minutes: number; paid: boolean }
const clients = [
  { name: "Moss Museum", bar: "bg-emerald-500", rate: 80 },
  { name: "Parade Shoes", bar: "bg-orange-500", rate: 95 },
  { name: "Night Bus Radio", bar: "bg-indigo-500", rate: 70 },
  { name: "Our own work", bar: "bg-foreground/30", rate: 0 },
]
const week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
const today = 2
const entry = (id: string, day: number, start: number, minutes: number, client: number, what: string): Entry => ({
  id,
  day,
  start,
  minutes,
  client: clients[client].name,
  what,
  paid: client < 3,
})
const firstEntries: Entry[] = [
  entry("a", 2, 545, 80, 0, "Labels for the fern room"),
  entry("b", 2, 640, 45, 2, "Call about the winter jingle"),
  entry("c", 2, 700, 25, 3, "Send two bills"),
  entry("d", 1, 530, 150, 1, "Shoe box, fourth try"),
  entry("e", 1, 720, 95, 0, "Map of the garden"),
  entry("f", 1, 840, 110, 1, "Photos with the red pair"),
  entry("g", 0, 555, 120, 2, "Sleeve for the tape"),
  entry("h", 0, 700, 60, 3, "Clean up the shared drive"),
  entry("i", 0, 800, 130, 0, "Labels for the fern room"),
]
const goal = 32 * 60
const spell = (minutes: number) => `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")}`
const at = (minutes: number) => `${Math.floor(minutes / 60) % 24}:${String(minutes % 60).padStart(2, "0")}`
const colorOf = (name: string) => clients.find((client) => client.name === name)?.bar

export function TimeLog() {
  const [entries, setEntries] = React.useState(firstEntries)
  const [active, setActive] = React.useState("Time")
  const [what, setWhat] = React.useState("Second round of fern labels")
  const [client, setClient] = React.useState(clients[0].name)
  const [seconds, setSeconds] = React.useState<number | undefined>(1284)
  const [only, setOnly] = React.useState<string>()
  const [editing, setEditing] = React.useState<Entry>()
  const running = seconds !== undefined

  React.useEffect(() => {
    if (!running) return
    const began = Date.now() - (seconds ?? 0) * 1000
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - began) / 1000)), 1000)
    return () => clearInterval(timer)
    // Restarts only when the timer starts or stops.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running])

  const live = Math.floor((seconds ?? 0) / 60)
  const sum = (list: Entry[]) => list.reduce((total, item) => total + item.minutes, 0)
  const total = sum(entries) + live
  const earned = entries.reduce(
    (money, item) => money + (item.paid ? (item.minutes / 60) * (clients.find((one) => one.name === item.client)?.rate ?? 0) : 0),
    0
  )
  const shown = entries.filter((item) => !only || item.client === only)
  const toggle = () => {
    if (!running) return setSeconds(0)
    const minutes = Math.max(1, live)
    setEntries([
      {
        id: crypto.randomUUID(),
        what: what.trim() || "No description",
        client,
        day: today,
        start: 775 - minutes,
        minutes,
        paid: client !== clients[3].name,
      },
      ...entries,
    ])
    setSeconds(undefined)
    setWhat("")
    toast(`${spell(minutes)} added`, { description: client, tone: "success" })
  }
  const again = (item: Entry) => {
    if (running) return toast("Stop the timer first", { tone: "error" })
    setWhat(item.what)
    setClient(item.client)
    setSeconds(0)
  }
  const remove = (item: Entry) => {
    setEntries(entries.filter((other) => other.id !== item.id))
    setEditing(undefined)
    toast("Entry removed", { action: { label: "Undo", onClick: () => setEntries(entries) } })
  }
  const time = seconds ?? 0
  const digits = [Math.floor(time / 3600), Math.floor(time / 60) % 60, time % 60].map((part) => String(part).padStart(2, "0")).join(":")
  const tallest = Math.max(8 * 60, ...week.map((_, day) => sum(entries.filter((item) => item.day === day))))
  const sections: NavSection[] = [
    {
      items: [
        { label: "Time", icon: Timer },
        { label: "Clients", icon: Users },
        { label: "Bills", icon: Receipt, badge: 1 },
        { label: "Reports", icon: ChartNoAxesColumn },
      ],
    },
  ]
  return (
    <AppShell
      variant="inset"
      sidebar={
        <AppSidebar
          workspace={{ name: "Two Desks Studio", mark: <Timer />, tint: "bg-brand-600" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Leela Varma", detail: "Designer" }}
        />
      }
      title={<h1 className="text-sm font-medium">{active}</h1>}
      actions={
        <>
          <span className="text-[13px] text-muted-foreground max-sm:hidden">December 28 to January 3</span>
          <ThemeToggle />
        </>
      }
    >
      {active !== "Time" ? (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<Timer />}
            title={`${active} goes here`}
            description="This screen shows your time. Put your own page behind this link."
            action={
              <SwankButton size="sm" onClick={() => setActive("Time")}>
                Back to your time
              </SwankButton>
            }
          />
        </div>
      ) : (
        <>
          <div className="h-full overflow-y-auto">
            <div className="mx-auto max-w-5xl px-4 py-6 md:px-8">
              <section aria-label="Timer" className="flex flex-wrap items-center gap-2 rounded-3xl bg-card p-2.5 shadow-sm ring-1 ring-border/80">
                <input
                  aria-label="What are you working on?"
                  placeholder="What are you working on?"
                  value={what}
                  onChange={(event) => setWhat(event.target.value)}
                  onKeyDown={(event) => event.key === "Enter" && toggle()}
                  className="h-10 min-w-48 flex-1 rounded-xl bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                />
                <MenuSelect
                  label="Client"
                  variant="ghost"
                  align="end"
                  value={client}
                  onValueChange={setClient}
                  options={clients.map((one) => ({ value: one.name, icon: <span className={cn("block size-2.5 rounded-full", one.bar)} /> }))}
                  icon={<span className={cn("block size-2.5 rounded-full", colorOf(client))} />}
                />
                <span
                  role="timer"
                  className={cn("w-22 text-center text-lg max-sm:ml-auto max-sm:pr-2 font-medium tabular-nums", !running && "text-muted-foreground")}
                >
                  {digits}
                </span>
                <SwankButton
                  variant="primary"
                  onClick={toggle}
                  className={cn("w-22 max-sm:w-full", running && "bg-red-600 text-white hover:bg-red-700")}
                >
                  {running ? <Square className="fill-current" /> : <Play className="fill-current" />}
                  {running ? "Stop" : "Start"}
                </SwankButton>
              </section>
              <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_19rem]">
                <div className="space-y-6 max-lg:order-last">
                  {week
                    .map((_, i) => today - i)
                    .filter((day) => day >= 0)
                    .map((day) => {
                      const list = shown.filter((item) => item.day === day).toSorted((a, b) => b.start - a.start)
                      return (
                        list.length > 0 && (
                          <section key={day} aria-label={week[day]}>
                            <div className="mb-2 flex items-baseline justify-between px-1 text-[13px]">
                              <h2 className="font-medium">{day === today ? "Today" : day === today - 1 ? "Yesterday" : week[day]}</h2>
                              <span className="text-muted-foreground tabular-nums">{spell(sum(list))}</span>
                            </div>
                            <ul className="divide-y divide-border/60 rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
                              {list.map((item) => (
                                <li key={item.id} className="group flex min-h-13 items-center gap-3 px-3.5 py-2">
                                  <span aria-hidden className={cn("h-7 w-1 shrink-0 rounded-full", colorOf(item.client))} />
                                  <button
                                    type="button"
                                    onClick={() => setEditing(item)}
                                    className="min-w-0 flex-1 rounded-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                  >
                                    <span className="block truncate font-medium">{item.what}</span>
                                    <span className="block truncate text-xs text-muted-foreground">{item.client}</span>
                                  </button>
                                  <span className="text-xs text-muted-foreground tabular-nums max-sm:hidden">
                                    {at(item.start)} to {at(item.start + item.minutes)}
                                  </span>
                                  <span className="w-14 text-right font-medium tabular-nums">{spell(item.minutes)}</span>
                                  <IconButton small label={`Go on with ${item.what}`} onClick={() => again(item)}>
                                    <Play />
                                  </IconButton>
                                </li>
                              ))}
                            </ul>
                          </section>
                        )
                      )
                    })}
                  {!shown.length && (
                    <EmptyState
                      icon={<Timer />}
                      title="No time for this client yet"
                      action={<SwankButton onClick={() => setOnly(undefined)}>Show everyone</SwankButton>}
                    />
                  )}
                </div>
                <div className="space-y-4">
                  <section aria-label="This week" className="rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
                    <h2 className="text-[13px] text-muted-foreground">This week</h2>
                    <p className="mt-0.5 text-2xl font-semibold tracking-tight tabular-nums">{spell(total)}</p>
                    <p className="text-[13px] text-muted-foreground">
                      {total < goal ? `${spell(goal - total)} until your ${goal / 60} hours` : "You reached your hours"}
                    </p>
                    <div aria-hidden className="mt-5 flex h-32 items-end gap-2">
                      {week.map((name, day) => (
                        <div key={name} className="flex h-full flex-1 flex-col justify-end gap-1.5">
                          <div className="flex flex-col-reverse gap-px overflow-hidden rounded-md">
                            {clients.map((one) => {
                              const minutes =
                                sum(entries.filter((item) => item.day === day && item.client === one.name)) +
                                (day === today && one.name === client ? live : 0)
                              return (
                                minutes > 0 && (
                                  <span
                                    key={one.name}
                                    className={cn("w-full transition-opacity", one.bar, only && only !== one.name && "opacity-20")}
                                    style={{ height: (minutes / tallest) * 100 }}
                                  />
                                )
                              )
                            })}
                            {day > today && <span className="h-1 rounded-full bg-muted" />}
                          </div>
                          <span className={cn("text-center text-[11px] text-muted-foreground", day === today && "font-medium text-foreground")}>
                            {name.slice(0, 1)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>
                  <section aria-label="By client" className="rounded-2xl bg-card p-2 text-[13px] shadow-xs ring-1 ring-border/70">
                    {clients.map((one) => {
                      const minutes = sum(entries.filter((item) => item.client === one.name)) + (one.name === client ? live : 0)
                      return (
                        <button
                          key={one.name}
                          type="button"
                          aria-pressed={only === one.name}
                          onClick={() => setOnly(only === one.name ? undefined : one.name)}
                          className="block w-full rounded-xl px-2.5 py-2 text-left outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-muted"
                        >
                          <span className="flex justify-between">
                            <span className="font-medium">{one.name}</span>
                            <span className="text-muted-foreground tabular-nums">{spell(minutes)}</span>
                          </span>
                          <span className="mt-1.5 block h-1.5 rounded-full bg-foreground/6">
                            <span className={cn("block h-full rounded-full", one.bar)} style={{ width: `${(minutes / total) * 100}%` }} />
                          </span>
                        </button>
                      )
                    })}
                    <p className="mt-2 flex justify-between border-t border-border/60 px-2.5 pt-3 pb-1.5">
                      <span className="text-muted-foreground">To bill so far</span>
                      <span className="font-medium tabular-nums">${Math.round(earned).toLocaleString("en-US")}</span>
                    </p>
                  </section>
                </div>
              </div>
            </div>
          </div>
          <Dialog
            open={!!editing}
            onOpenChange={(open) => !open && setEditing(undefined)}
            title="Edit this entry"
            footer={
              editing && (
                <>
                  <SwankButton variant="ghost" className="mr-auto" onClick={() => remove(editing)}>
                    Remove
                  </SwankButton>
                  <SwankButton onClick={() => setEditing(undefined)}>Cancel</SwankButton>
                  <SwankButton
                    variant="primary"
                    disabled={!editing.what.trim()}
                    onClick={() => {
                      setEntries(entries.map((item) => (item.id === editing.id ? editing : item)))
                      setEditing(undefined)
                    }}
                  >
                    Save
                  </SwankButton>
                </>
              )
            }
          >
            {editing && (
              <div className="space-y-4">
                <TextField label="What it was" value={editing.what} onValueChange={(next) => setEditing({ ...editing, what: next })} />
                <NumberInput
                  label="Minutes"
                  min={1}
                  max={720}
                  step={5}
                  value={editing.minutes}
                  onValueChange={(minutes) => setEditing({ ...editing, minutes })}
                />
                <MenuSelect
                  label="Client"
                  value={editing.client}
                  onValueChange={(next) => setEditing({ ...editing, client: next })}
                  options={clients.map((one) => one.name)}
                />
                <Switch row label="Goes on the bill" checked={editing.paid} onCheckedChange={(paid) => setEditing({ ...editing, paid })} />
              </div>
            )}
          </Dialog>
        </>
      )}
      <Toaster />
    </AppShell>
  )
}
