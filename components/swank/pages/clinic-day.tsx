"use client"

import * as React from "react"
import { CalendarDays, ChevronLeft, ChevronRight, PawPrint, Phone, Pill, Plus, Receipt } from "lucide-react"

import { AppShell, AppSidebar, type NavSection } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { Badge, type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { Dialog } from "@/components/swank/dialog"
import { EmptyState } from "@/components/swank/empty-state"
import { IconButton } from "@/components/swank/icon-button"
import { MenuSelect } from "@/components/swank/menu-select"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type VisitState = "booked" | "waiting" | "inside" | "done"
type Visit = {
  id: string
  who: string
  animal: string
  reason: string
  vet: string
  start: number
  long: number
  state: VisitState
  since?: number
  phone: string
  note?: string
}

const vets = [
  { id: "julia", name: "Julia Stone", role: "Dogs and cats", tone: "blue" as const },
  { id: "idris", name: "Idris Kaplan", role: "Birds, reptiles", tone: "green" as const },
  { id: "carla", name: "Carla Pinto", role: "Surgery", tone: "violet" as const },
  { id: "nurse", name: "Nurse room", role: "Vaccines, nails", tone: "amber" as const },
]
const visit = (
  id: string,
  vet: string,
  start: number,
  long: number,
  who: string,
  animal: string,
  reason: string,
  state: VisitState = "booked",
  more: Partial<Visit> = {}
): Visit => ({ id, vet, start, long, who, animal, reason, state, phone: "555 01" + (40 + id.charCodeAt(0) - 97), ...more })
// Times are minutes after midnight.
const firstVisits: Visit[] = [
  visit("a", "julia", 510, 30, "Biscuit", "Beagle", "Limps on the left", "done"),
  visit("b", "julia", 570, 45, "Mozart", "Gray cat", "Will not eat", "done"),
  visit("c", "julia", 645, 30, "Pickle", "Terrier", "Itchy ears", "inside", { note: "Gets nervous around the scale. Weigh last." }),
  visit("d", "julia", 690, 30, "Dame Judy", "Old tabby", "Yearly check", "waiting", { since: 14 }),
  visit("e", "julia", 840, 60, "Rocket", "Greyhound", "Heart scan"),
  visit("f", "idris", 540, 45, "Captain", "Parrot", "Pulls out feathers", "done"),
  visit("g", "idris", 660, 45, "Noodle", "Corn snake", "Bad shed", "inside"),
  visit("h", "idris", 735, 30, "Shelly", "Tortoise", "Beak trim", "waiting", { since: 6 }),
  visit("i", "idris", 870, 45, "Pip and Dot", "Two finches", "First visit"),
  visit("j", "carla", 540, 120, "Bruno", "Mastiff", "Knee, part two", "done", { note: "Goes home at four. Owner has the cone." }),
  visit("k", "carla", 690, 75, "Olive", "Kitten", "Spay"),
  visit("l", "carla", 825, 90, "Tank", "Bulldog", "Eyelid"),
  visit("m", "nurse", 525, 15, "Waffle", "Spaniel", "Booster", "done"),
  visit("n", "nurse", 630, 15, "Mrs. Fig", "Rabbit", "Nails", "waiting", { since: 22 }),
  visit("o", "nurse", 675, 15, "Zorro", "Black cat", "Booster"),
  visit("p", "nurse", 780, 30, "Puppy group", "Five puppies", "First shots"),
]
const states: Record<VisitState, { label: string; tone: Tone; next?: VisitState; action?: string }> = {
  booked: { label: "Booked", tone: "gray", next: "waiting", action: "They are here" },
  waiting: { label: "Waiting", tone: "amber", next: "inside", action: "Call them in" },
  inside: { label: "Inside", tone: "blue", next: "done", action: "Visit is over" },
  done: { label: "Done", tone: "green" },
}
const [opens, closes, now] = [480, 1020, 663]
const hourTall = 84
const clock = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`
const days = ["Tuesday, December 29", "Wednesday, December 30", "Thursday, December 31"]

export function ClinicDay() {
  const [visits, setVisits] = React.useState(firstVisits)
  const [active, setActive] = React.useState("Today")
  const [day, setDay] = React.useState(1)
  const [hidden, setHidden] = React.useState<string[]>([])
  const [open, setOpen] = React.useState<string>()
  const [draft, setDraft] = React.useState<{ vet: string; start: number; who: string; reason: string; long: string }>()
  const [drag, setDrag] = React.useState<{ id: string; vet: string; start: number; moved: boolean }>()
  const grab = React.useRef({ x: 0, y: 0, offset: 0 })
  const board = React.useRef<HTMLDivElement>(null)
  const scroller = React.useRef<HTMLDivElement>(null)

  const shownVets = vets.filter((vet) => !hidden.includes(vet.id))
  const list = day === 1 ? visits : []
  const current = visits.find((entry) => entry.id === open)
  const waiting = list.filter((entry) => entry.state === "waiting").toSorted((a, b) => (b.since ?? 0) - (a.since ?? 0))
  const patch = (id: string, change: Partial<Visit>) => setVisits((old) => old.map((entry) => (entry.id === id ? { ...entry, ...change } : entry)))
  const clash = (id: string, vet: string, start: number, long: number) =>
    visits.some((entry) => entry.id !== id && entry.vet === vet && entry.start < start + long && start < entry.start + entry.long)

  React.useEffect(() => {
    scroller.current?.scrollTo({ top: ((now - opens) / 60) * hourTall - 220 })
  }, [])

  const spotAt = (x: number, y: number) => {
    const box = board.current!.getBoundingClientRect()
    const column = Math.max(0, Math.min(shownVets.length - 1, Math.floor(((x - box.left) / box.width) * shownVets.length)))
    const minutes = Math.round((((y - box.top) / hourTall) * 60) / 15) * 15 + opens
    return { vet: shownVets[column].id, minutes }
  }
  const drop = (entry: Visit) => {
    if (!drag?.moved) setOpen(entry.id)
    else if (clash(entry.id, drag.vet, drag.start, entry.long))
      toast("That spot is taken", { description: `${entry.who} stays at ${clock(entry.start)}.`, tone: "error" })
    else if (drag.vet !== entry.vet || drag.start !== entry.start) {
      patch(entry.id, { vet: drag.vet, start: drag.start })
      toast(`${entry.who} moved to ${clock(drag.start)}`, {
        tone: "success",
        action: { label: "Undo", onClick: () => patch(entry.id, { vet: entry.vet, start: entry.start }) },
      })
    }
    setDrag(undefined)
  }
  const advance = (entry: Visit) => {
    const next = states[entry.state].next
    if (next) patch(entry.id, { state: next, since: next === "waiting" ? 0 : undefined })
  }
  const sections: NavSection[] = [
    {
      items: [
        { label: "Today", icon: CalendarDays },
        { label: "Patients", icon: PawPrint },
        { label: "Call back", icon: Phone, badge: 3 },
        { label: "Medicine", icon: Pill },
        { label: "Bills", icon: Receipt },
      ],
    },
  ]
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Tansy Lane Vets", mark: <PawPrint />, tint: "bg-emerald-600" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Britt Nyholm", detail: "Front desk" }}
          footer={
            <fieldset className="space-y-1.5 px-2 pb-2 text-[13px]">
              <legend className="mb-2 text-xs text-muted-foreground">Show</legend>
              {vets.map((vet) => (
                <Checkbox
                  key={vet.id}
                  label={vet.name}
                  checked={!hidden.includes(vet.id)}
                  disabled={shownVets.length === 1 && !hidden.includes(vet.id)}
                  onCheckedChange={(on) => setHidden(on ? hidden.filter((id) => id !== vet.id) : [...hidden, vet.id])}
                />
              ))}
            </fieldset>
          }
        />
      }
      title={
        <div className="flex items-center gap-1">
          <IconButton small label="Day before" disabled={day === 0} onClick={() => setDay(day - 1)}>
            <ChevronLeft />
          </IconButton>
          <IconButton small label="Day after" disabled={day === 2} onClick={() => setDay(day + 1)}>
            <ChevronRight />
          </IconButton>
          <h1 className="ml-1 truncate text-sm font-medium">{days[day]}</h1>
        </div>
      }
      actions={
        <>
          <SwankButton size="sm" variant="primary" onClick={() => setDraft({ vet: shownVets[0].id, start: 960, who: "", reason: "", long: "30" })}>
            <Plus />
            Book
          </SwankButton>
          <ThemeToggle className="max-sm:hidden" />
        </>
      }
    >
      {active !== "Today" && (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<CalendarDays />}
            title={`${active} goes here`}
            description="This screen shows the day. Put your own page behind this link."
            action={<SwankButton onClick={() => setActive("Today")}>Back to today</SwankButton>}
          />
        </div>
      )}
      <div className={cn("flex h-full min-h-0", active !== "Today" && "hidden")}>
        <div ref={scroller} className="relative min-w-0 flex-1 overflow-auto">
          <div style={{ minWidth: 56 + shownVets.length * 156 }}>
            <div className="sticky top-0 z-20 flex border-b border-border/70 bg-background">
              <span className="sticky left-0 w-14 shrink-0 bg-background" />
              {shownVets.map((vet) => {
                const own = list.filter((entry) => entry.vet === vet.id)
                return (
                  <div key={vet.id} className="flex h-15 min-w-0 flex-1 items-center gap-2.5 border-l border-border/60 px-3 text-[13px]">
                    <SwankAvatar name={vet.name} className="size-7 max-sm:hidden" />
                    <div className="min-w-0">
                      <p className="truncate font-medium">{vet.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{vet.role}</p>
                    </div>
                    <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                      {own.filter((entry) => entry.state === "done").length}/{own.length}
                    </span>
                  </div>
                )
              })}
            </div>
            <div className="flex">
              <div aria-hidden className="sticky left-0 z-10 w-14 shrink-0 bg-background">
                {Array.from({ length: (closes - opens) / 60 }, (_, i) => (
                  <div key={i} className="relative" style={{ height: hourTall }}>
                    {i > 0 && (
                      <span className="absolute -top-2 right-2.5 text-[11px] text-muted-foreground tabular-nums">{clock(opens + i * 60)}</span>
                    )}
                  </div>
                ))}
              </div>
              <div ref={board} className="relative flex flex-1" style={{ height: ((closes - opens) / 60) * hourTall }}>
                {shownVets.map((vet) => (
                  <button
                    key={vet.id}
                    type="button"
                    aria-label={`Book with ${vet.name}`}
                    onClick={(event) => {
                      const spot = event.detail ? spotAt(event.clientX, event.clientY - hourTall / 8) : { vet: vet.id, minutes: 960 }
                      setDraft({ vet: vet.id, start: Math.min(closes - 15, Math.max(opens, spot.minutes)), who: "", reason: "", long: "30" })
                    }}
                    className="min-w-0 flex-1 cursor-pointer border-l border-border/60 outline-none hover:bg-foreground/[0.015] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                    style={{
                      backgroundImage: "linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
                      backgroundSize: `100% ${hourTall}px`,
                    }}
                  />
                ))}
                {list
                  .filter((entry) => !hidden.includes(entry.vet))
                  .map((entry) => {
                    const moving = drag?.id === entry.id && drag.moved
                    const [vet, start] = moving ? [drag.vet, drag.start] : [entry.vet, entry.start]
                    const column = shownVets.findIndex((one) => one.id === vet)
                    const bad = moving && clash(entry.id, vet, start, entry.long)
                    const tone = tones[vets.find((one) => one.id === vet)!.tone]
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        aria-label={`${entry.who}, ${entry.reason}, ${clock(start)}, ${states[entry.state].label}`}
                        onPointerDown={(event) => {
                          if (event.button || event.pointerType === "touch") return
                          event.currentTarget.setPointerCapture(event.pointerId)
                          grab.current = {
                            x: event.clientX,
                            y: event.clientY,
                            offset: event.clientY - event.currentTarget.getBoundingClientRect().top,
                          }
                          setDrag({ id: entry.id, vet: entry.vet, start: entry.start, moved: false })
                        }}
                        onPointerMove={(event) => {
                          if (drag?.id !== entry.id) return
                          if (!drag.moved && Math.hypot(event.clientX - grab.current.x, event.clientY - grab.current.y) < 5) return
                          const spot = spotAt(event.clientX, event.clientY - grab.current.offset)
                          setDrag({ id: entry.id, vet: spot.vet, start: Math.min(closes - entry.long, Math.max(opens, spot.minutes)), moved: true })
                        }}
                        onPointerUp={() => drag && drop(entry)}
                        onPointerCancel={() => setDrag(undefined)}
                        onClick={(event) => {
                          if (event.detail === 0 || !window.matchMedia("(pointer: fine)").matches) setOpen(entry.id)
                        }}
                        className={cn(
                          "absolute flex flex-col overflow-hidden rounded-xl bg-card px-2.5 text-left text-xs shadow-xs ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          entry.long < 30 ? "justify-center" : "pt-1.5",
                          entry.state === "done" && "opacity-70",
                          entry.state === "inside" && "ring-2 ring-brand-500/70",
                          moving && "z-10 cursor-grabbing opacity-100 shadow-xl",
                          bad && "ring-2 ring-red-500"
                        )}
                        style={{
                          left: `calc(${(column / shownVets.length) * 100}% + 4px)`,
                          width: `calc(${100 / shownVets.length}% - 8px)`,
                          top: ((start - opens) / 60) * hourTall + 1,
                          height: (entry.long / 60) * hourTall - 2,
                        }}
                      >
                        <span aria-hidden className={cn("absolute inset-0", tone.soft, "opacity-60")} />
                        <span className="relative flex w-full items-baseline gap-1.5">
                          <span className="truncate font-medium text-foreground">{entry.who}</span>
                          {entry.long < 30 && <span className="truncate text-muted-foreground">{entry.reason}</span>}
                          <span className="ml-auto shrink-0 text-[11px] text-muted-foreground tabular-nums">{clock(start)}</span>
                        </span>
                        {entry.long >= 30 && <span className="relative truncate text-muted-foreground">{entry.reason}</span>}
                        {entry.long >= 45 && entry.state !== "booked" && (
                          <Badge tone={states[entry.state].tone} className="relative mt-1.5 self-start">
                            {states[entry.state].label}
                          </Badge>
                        )}
                      </button>
                    )
                  })}
                {day === 1 && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 z-10 h-px bg-red-500"
                    style={{ top: ((now - opens) / 60) * hourTall }}
                  >
                    <span className="absolute -top-1 -left-1 size-2 rounded-full bg-red-500" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <aside aria-label="Waiting room" className="hidden w-72 shrink-0 overflow-y-auto border-l border-border/70 p-4 text-[13px] xl:block">
          <h2 className="text-sm font-medium">Waiting room</h2>
          <p className="mb-3 text-muted-foreground">
            {waiting.length ? `${waiting.length} here, longest ${waiting[0].since} min` : "Nobody is waiting"}
          </p>
          <ul className="space-y-2">
            {waiting.map((entry) => (
              <li key={entry.id} className="rounded-2xl bg-card p-3 shadow-xs ring-1 ring-border/70">
                <div className="flex items-baseline gap-2">
                  <button
                    type="button"
                    onClick={() => setOpen(entry.id)}
                    className="truncate rounded-sm font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {entry.who}
                  </button>
                  <span className="truncate text-muted-foreground">{entry.animal}</span>
                  <span className={cn("ml-auto shrink-0 text-xs tabular-nums", (entry.since ?? 0) > 15 ? tones.red.text : "text-muted-foreground")}>
                    {entry.since} min
                  </span>
                </div>
                <p className="mt-0.5 text-muted-foreground">
                  {entry.reason}, {vets.find((vet) => vet.id === entry.vet)?.name}
                </p>
                <SwankButton size="sm" className="mt-2.5 w-full" onClick={() => advance(entry)}>
                  Call them in
                </SwankButton>
              </li>
            ))}
          </ul>
          <h2 className="mt-6 mb-2 text-sm font-medium">Coming next</h2>
          <ul className="divide-y divide-border/60">
            {list
              .filter((entry) => entry.state === "booked")
              .toSorted((a, b) => a.start - b.start)
              .slice(0, 5)
              .map((entry) => (
                <li key={entry.id} className="flex h-11 items-center gap-3">
                  <span className="w-10 text-muted-foreground tabular-nums">{clock(entry.start)}</span>
                  <span className="min-w-0 flex-1 truncate">{entry.who}</span>
                  <SwankButton size="sm" variant="ghost" onClick={() => advance(entry)}>
                    Here
                  </SwankButton>
                </li>
              ))}
          </ul>
        </aside>
      </div>
      <Dialog
        open={!!current}
        onOpenChange={(isOpen) => !isOpen && setOpen(undefined)}
        title={current?.who ?? ""}
        description={current && `${current.animal}, ${current.reason.toLowerCase()}`}
        footer={
          current && (
            <>
              <SwankButton
                variant="ghost"
                className="mr-auto"
                onClick={() => {
                  setVisits(visits.filter((entry) => entry !== current))
                  setOpen(undefined)
                  toast(`${current.who} is off the list`, { action: { label: "Undo", onClick: () => setVisits(visits) } })
                }}
              >
                Cancel visit
              </SwankButton>
              {states[current.state].action && (
                <SwankButton
                  variant="primary"
                  onClick={() => {
                    advance(current)
                    setOpen(undefined)
                  }}
                >
                  {states[current.state].action}
                </SwankButton>
              )}
            </>
          )
        }
      >
        {current && (
          <dl className="space-y-2.5 text-[13px]">
            {[
              ["When", `${clock(current.start)} to ${clock(current.start + current.long)}`],
              ["With", vets.find((vet) => vet.id === current.vet)!.name],
              ["Phone", current.phone],
              ["State", states[current.state].label],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="tabular-nums">{value}</dd>
              </div>
            ))}
            {current.note && <p className={cn("rounded-xl px-3 py-2.5 leading-5", tones.amber.soft)}>{current.note}</p>}
          </dl>
        )}
      </Dialog>
      <Dialog
        open={!!draft}
        onOpenChange={(isOpen) => !isOpen && setDraft(undefined)}
        title="Book a visit"
        description={draft && `${clock(draft.start)} with ${vets.find((vet) => vet.id === draft.vet)!.name}`}
        footer={
          draft && (
            <>
              <SwankButton onClick={() => setDraft(undefined)}>Cancel</SwankButton>
              <SwankButton
                variant="primary"
                disabled={!draft.who.trim() || clash("", draft.vet, draft.start, Number(draft.long))}
                onClick={() => {
                  setVisits([
                    ...visits,
                    {
                      id: crypto.randomUUID(),
                      who: draft.who.trim(),
                      animal: "New patient",
                      reason: draft.reason.trim() || "Check",
                      vet: draft.vet,
                      start: draft.start,
                      long: Number(draft.long),
                      state: "booked",
                      phone: "Not given",
                    },
                  ])
                  setDay(1)
                  setDraft(undefined)
                }}
              >
                Book
              </SwankButton>
            </>
          )
        }
      >
        {draft && (
          <div className="space-y-4">
            <TextField label="Animal’s name" value={draft.who} onValueChange={(who) => setDraft({ ...draft, who })} />
            <TextField label="What is wrong" optional value={draft.reason} onValueChange={(reason) => setDraft({ ...draft, reason })} />
            <div className="flex flex-wrap gap-2">
              <MenuSelect
                label="With"
                value={draft.vet}
                onValueChange={(vet) => setDraft({ ...draft, vet })}
                options={vets.map((vet) => ({ value: vet.id, label: vet.name }))}
              />
              <MenuSelect
                label="At"
                value={String(draft.start)}
                onValueChange={(start) => setDraft({ ...draft, start: Number(start) })}
                options={Array.from({ length: (closes - opens) / 30 }, (_, i) => opens + i * 30)
                  .concat(draft.start % 30 ? [draft.start] : [])
                  .sort((a, b) => a - b)
                  .map((value) => ({ value: String(value), label: clock(value) }))}
              />
              <MenuSelect
                label="Length"
                value={draft.long}
                onValueChange={(long) => setDraft({ ...draft, long })}
                options={["15", "30", "45", "60"].map((value) => ({ value, label: `${value} min` }))}
              />
            </div>
            {clash("", draft.vet, draft.start, Number(draft.long)) && (
              <p role="alert" className={cn("text-[13px]", tones.red.text)}>
                Someone is already booked at that time.
              </p>
            )}
          </div>
        )}
      </Dialog>
      <Toaster />
    </AppShell>
  )
}
