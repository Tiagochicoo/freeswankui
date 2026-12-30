"use client"

import * as React from "react"
import { ArrowRight, ChartGantt, CircleCheck, CircleDashed, CircleDotDashed, Hammer, HardHat, Mountain, Plus, Share2, Truck } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { AvatarStack, SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { EmptyState } from "@/components/swank/empty-state"
import { Dialog } from "@/components/swank/dialog"
import { GanttLegend, type GanttRow, type GanttSegment, HandoffGantt } from "@/components/swank/handoff-gantt"
import { MenuSelect } from "@/components/swank/menu-select"
import { NumberInput } from "@/components/swank/number-input"
import { Panel } from "@/components/swank/panel"
import { PlanOptions } from "@/components/swank/plan-options"
import { ReorderQueue } from "@/components/swank/reorder-queue"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { ThresholdBars } from "@/components/swank/threshold-bars"
import { TickTimeline } from "@/components/swank/tick-timeline"
import { toast, Toaster } from "@/components/swank/toaster"

type Shop = {
  id: string
  name: string
  city: string
  lead: string
  /** Days until it is ready for the crew. */ prep: number
  crew: number
  finish: number
  promised: number
}
type Slot = { shop: Shop; start: number; end: number; opens: number; late: number; waits: number }
const first: Shop[] = [
  { id: "brick", name: "Brickyard", city: "Ghent", lead: "Ida Vos", prep: 0, crew: 8, finish: 8, promised: 22 },
  { id: "tram", name: "Tram Shed", city: "Utrecht", lead: "Bram Peeters", prep: 2, crew: 7, finish: 10, promised: 34 },
  { id: "silo", name: "Silo Nine", city: "Cologne", lead: "Noor Aziz", prep: 5, crew: 8, finish: 3, promised: 20 },
  { id: "annex", name: "The Annex", city: "Ghent", lead: "Felix Brandt", prep: 9, crew: 6, finish: 4, promised: 28 },
  { id: "foundry", name: "Foundry", city: "Utrecht", lead: "Lotte Smit", prep: 14, crew: 7, finish: 6, promised: 38 },
  { id: "quay", name: "Quayside", city: "Cologne", lead: "Emre Tunc", prep: 20, crew: 6, finish: 9, promised: 60 },
]
const fitted: Shop[] = [
  { id: "pool", name: "Old Pool", city: "Ghent", lead: "Bram Peeters", prep: 0, crew: 0, finish: 5, promised: 9 },
  { id: "arch", name: "Arch 42", city: "Cologne", lead: "Felix Brandt", prep: 0, crew: 0, finish: 11, promised: 9 },
  { id: "loft", name: "Paper Loft", city: "Utrecht", lead: "Ida Vos", prep: 0, crew: 0, finish: 14, promised: 18 },
]
const perDay = 3.2
const crewCost = 18
const horizon = 63
const day = (value: number, options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" }) =>
  new Date(2026, 11, 30 + value).toLocaleDateString("en-US", options)
const days = (count: number) => `${count} ${count === 1 ? "day" : "days"}`

/** Each shop gets the first free crew once it is ready. */
function plan(shops: Shop[], crews = 1): Slot[] {
  const free = Array.from({ length: crews }, () => 0)
  return shops.map((shop) => {
    const crew = free.indexOf(Math.min(...free))
    const start = Math.max(shop.prep, free[crew])
    const end = start + shop.crew
    if (shop.crew) free[crew] = end
    const opens = end + shop.finish
    return { shop, start, end, opens, late: Math.max(0, opens - shop.promised), waits: start - shop.prep }
  })
}
const total = (slots: Slot[]) => slots.reduce((sum, slot) => sum + slot.late, 0)

/** Tries every order behind the shop that has the crew now. Fine for a short queue. */
function best(shops: Shop[]) {
  const orders = (list: Shop[]): Shop[][] =>
    list.length < 2 ? [list] : list.flatMap((shop) => orders(list.filter((other) => other !== shop)).map((rest) => [shop, ...rest]))
  if (shops.length > 7) return shops.toSorted((a, b) => (a === shops[0] ? -1 : b === shops[0] ? 1 : a.promised - b.promised))
  return orders(shops.slice(1))
    .map((rest) => [shops[0], ...rest])
    .reduce((a, b) => (total(plan(b)) < total(plan(a)) ? b : a), shops)
}
const sections: NavSection[] = [
  {
    items: [
      { label: "Schedule", icon: ChartGantt },
      { label: "Gyms", icon: Mountain, badge: 9 },
      { label: "Builders", icon: HardHat, badge: 1 },
      { label: "Deliveries", icon: Truck },
    ],
  },
  {
    label: "Seasons",
    items: [
      { label: "Winter gyms", icon: CircleDotDashed, badge: "3 done" },
      { label: "Last summer", icon: CircleCheck },
      { label: "Next autumn", icon: CircleDashed },
    ],
  },
]

export function RolloutPlan() {
  const [shops, setShops] = React.useState(first)
  const [active, setActive] = React.useState("Schedule")
  const [option, setOption] = React.useState("keep")
  const [city, setCity] = React.useState("All cities")
  const [open, setOpen] = React.useState<string>()
  const [draft, setDraft] = React.useState<{ name: string; prep: number; crew: number; promised: number }>()
  const better = React.useMemo(() => best(shops), [shops])
  const order = option === "order" ? better : shops
  const crews = option === "crew" ? 2 : 1
  const slots = plan(order, crews)
  const done = fitted.map((shop) => plan([shop])[0])
  const all = [...slots, ...done]
  const late = all.filter((slot) => slot.late > 0).toSorted((a, b) => b.late - a.late)
  const inCity = (slot: Slot) => city === "All cities" || slot.shop.city === city
  const current = all.find((slot) => slot.shop.id === open)
  const setOrder = (ids: string[]) => {
    setShops(ids.map((id) => shops.find((shop) => shop.id === id)!))
    setOption("keep")
  }
  const goNext = (id: string) => {
    const before = order.map((shop) => shop.id)
    setOrder([before[0], id, ...before.slice(1).filter((other) => other !== id)])
    toast(`${order.find((shop) => shop.id === id)?.name} moved up`, { tone: "success", action: { label: "Undo", onClick: () => setShops(order) } })
  }
  const early = (slot: Slot) => {
    const ids = [order[0], slot.shop, ...order.slice(1).filter((shop) => shop !== slot.shop)]
    return slot.opens - (plan(ids).find((other) => other.shop === slot.shop)?.opens ?? slot.opens)
  }
  const base = total(done)
  const cost = (list: Slot[], extra = 0) => Math.round((total(list) + base) * perDay + extra)
  const segments = (slot: Slot): GanttSegment[] => {
    const cut = slot.late ? slot.shop.promised : Infinity
    const raw: GanttSegment[] = [
      { start: 0, end: slot.shop.prep, kind: "work" },
      { start: slot.shop.prep, end: slot.start, kind: "wait" },
      { start: slot.start, end: slot.end, kind: "shared" },
      { start: slot.end, end: slot.opens, kind: "work" },
    ]
    return [
      ...raw.map((part) => (part.kind === "work" ? { ...part, end: Math.max(part.start, Math.min(part.end, Math.max(cut, slot.end))) } : part)),
      ...(slot.late ? [{ start: Math.max(cut, slot.end), end: slot.opens, kind: "late" as const }] : []),
    ]
  }
  const row = (slot: Slot): GanttRow => ({
    id: slot.shop.id,
    label: slot.shop.name,
    detail: `${slot.shop.city}, ${slot.shop.lead}`,
    avatar: <SwankAvatar name={slot.shop.lead} />,
    promised: [0, slot.shop.promised],
    segments: segments(slot),
    result: day(slot.opens, { weekday: "short", month: "short", day: "numeric" }),
    note: slot.late
      ? `${days(slot.late)} over`
      : slot.shop.promised === slot.opens
        ? "Right on target"
        : `${days(slot.shop.promised - slot.opens)} ahead`,
    late: slot.late > 0,
  })
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Upwall", mark: <Mountain />, tint: "bg-brand-600" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Emre Tunc", detail: "Construction" }}
          footer={
            <ThresholdBars
              title="Hours on the tools"
              note="8 a day"
              limit={8}
              format={(value) => `${value} hours`}
              data={[
                ["Mon", 6],
                ["Tue", 7],
                ["Wed", 8],
                ["Thu", 9.5],
                ["Fri", 10],
                ["Sat", 4],
                ["Sun", 0.5],
                ["Mon", 6],
                ["Tue", 7.5],
                ["Wed", 8.6],
              ].map(([label, value]) => ({ label: String(label), value: Number(value), off: String(label)[0] === "S" }))}
            />
          }
        />
      }
      title={<Breadcrumb items={["Winter gyms", active]} />}
      actions={
        <>
          <AvatarStack names={["Ida Vos", "Bram Peeters", "Noor Aziz", "Lotte Smit"]} className="max-sm:hidden" />
          <SwankButton size="sm" onClick={() => toast("Link copied", { tone: "success" })}>
            <Share2 />
            Share
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      {active !== "Schedule" ? (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<ChartGantt />}
            title={`${active} goes here`}
            description="This screen shows the schedule. Put your own page behind this link."
            action={
              <SwankButton size="sm" onClick={() => setActive("Schedule")}>
                Back to the schedule
              </SwankButton>
            }
          />
        </div>
      ) : (
        <>
          <div className="mx-auto max-w-[90rem] space-y-3 p-4 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-2">
              <div>
                <h1 className="text-2xl font-medium tracking-[-0.03em]">
                  {late.length ? `${late.length} gyms ` : "Every gym "}
                  <span className="text-muted-foreground">{late.length ? "will miss their opening" : "opens as planned"}</span>
                </h1>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  Together they slip by <b className="font-medium text-foreground">{days(total(all))}</b>, about{" "}
                  <b className="font-medium text-foreground">${cost(slots)}k</b> in memberships.{" "}
                  {crews === 1 ? "One wall crew serves every site." : "Two wall crews split the sites."}
                </p>
              </div>
              <div className="flex gap-2">
                <MenuSelect
                  label="City"
                  align="end"
                  options={["All cities", ...new Set(all.map((slot) => slot.shop.city))]}
                  value={city}
                  onValueChange={setCity}
                />
                <SwankButton variant="primary" onClick={() => setDraft({ name: "", prep: 10, crew: 6, promised: 40 })}>
                  <Plus />
                  New gym
                </SwankButton>
              </div>
            </div>
            {late.length > 0 && (
              <Panel className="overflow-hidden">
                <ul className="-mr-px -mb-px max-sm:flex max-sm:snap-x max-sm:overflow-x-auto sm:grid sm:grid-cols-2 xl:grid-cols-4">
                  {late.slice(0, 4).map((slot) => {
                    const queued = order.indexOf(slot.shop) > 1 && crews === 1
                    const gain = queued ? early(slot) : 0
                    return (
                      <li
                        key={slot.shop.id}
                        className="border-r border-b border-border/70 p-4 text-[13px] max-sm:w-72 max-sm:shrink-0 max-sm:snap-start"
                      >
                        <p className="flex justify-between">
                          <span className="font-medium">{slot.shop.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {slot.waits > 0 ? `Idle for ${days(slot.waits)}` : `${days(slot.shop.finish)} of fit-out`}
                          </span>
                        </p>
                        <p className="mt-3 mb-3 leading-none">
                          <span className="text-[26px] font-medium tracking-[-0.03em] text-red-700 tabular-nums dark:text-red-400">+{slot.late}</span>{" "}
                          <span className="text-muted-foreground">{slot.late === 1 ? "day" : "days"} over target</span>
                        </p>
                        <TickTimeline
                          label={slot.shop.name}
                          total={56}
                          marker={slot.shop.promised}
                          phases={segments(slot).map((part) => ({
                            label: part.kind,
                            length: part.end - part.start,
                            tone: ({ work: "soft", wait: "quiet", shared: "solid", late: "late" } as const)[part.kind],
                          }))}
                        />
                        <p className="mt-2.5 flex justify-between text-xs">
                          <span>
                            <span className="text-muted-foreground">Target</span> {day(slot.shop.promised)}
                          </span>
                          <span>
                            <span className="text-muted-foreground">Likely</span> <b className="font-medium">{day(slot.opens)}</b>
                          </span>
                        </p>
                        <div className="mt-3 flex h-8 items-center justify-between border-t border-border/70 pt-6 pb-3">
                          <span className="text-xs text-muted-foreground">{gain > 0 ? `Jump the line, save ${days(gain)}` : slot.shop.lead}</span>
                          {gain > 0 ? (
                            <SwankButton size="sm" onClick={() => goNext(slot.shop.id)}>
                              Move up
                            </SwankButton>
                          ) : (
                            <SwankButton size="sm" onClick={() => setOpen(slot.shop.id)}>
                              Open
                              <ArrowRight />
                            </SwankButton>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </Panel>
            )}
            <div className="grid items-start gap-3 xl:grid-cols-[minmax(0,1fr)_21rem]">
              <Panel>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-3">
                  <h2 className="text-sm font-medium">
                    Sites <span className="font-normal text-muted-foreground">{all.filter(inCity).length}</span>
                  </h2>
                  <GanttLegend
                    items={[
                      { label: "Target", kind: "promised" },
                      { label: "Fit-out", kind: "work" },
                      { label: "Idle", kind: "wait" },
                      { label: "Wall crew", kind: "shared" },
                      { label: "Over", kind: "late" },
                    ]}
                  />
                </div>
                <HandoffGantt
                  label="Gym openings"
                  start={0}
                  end={horizon}
                  ticks={[0, 14, 28, 42, 56]}
                  formatTick={(value) => (value ? day(value) : "Today")}
                  resultLabel="Doors open"
                  selected={open}
                  onSelect={(id) => setOpen(id === open ? undefined : id)}
                  groups={[
                    { title: "Waiting on the wall crew", rows: slots.filter(inCity).map(row) },
                    { title: "Walls up, last touches", rows: done.filter(inCity).map(row) },
                  ].filter((group) => group.rows.length > 0)}
                />
              </Panel>
              <Panel>
                <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
                  <h2 className="text-sm font-medium">Who gets the crew</h2>
                  <span className="text-xs text-muted-foreground">Rearrange by dragging</span>
                </div>
                <ReorderQueue
                  className="px-2 pb-2"
                  label="Order of sites for the wall crew"
                  lockedIcon={<Hammer />}
                  onReorder={setOrder}
                  items={slots.map((slot, i) => ({
                    id: slot.shop.id,
                    label: slot.shop.name,
                    detail: `${day(slot.start)} to ${day(slot.end)}`,
                    note: i === 0 ? "On site" : slot.waits > 0 ? `Idle ${days(slot.waits)}` : "Ready",
                    locked: i === 0,
                  }))}
                />
                <div className="border-t border-border/70 p-2">
                  <div className="flex justify-between px-2 py-2">
                    <h2 className="text-sm font-medium">Ways forward</h2>
                    <span className="text-xs text-muted-foreground">Missed income</span>
                  </div>
                  <PlanOptions
                    label="Ways forward"
                    value={option}
                    onValueChange={setOption}
                    format={(amount) => `$${amount}k`}
                    options={[
                      {
                        value: "keep",
                        label: "Leave it as it is",
                        detail: `${days(total(plan(shops)) + base)} over target`,
                        amount: cost(plan(shops)),
                      },
                      {
                        value: "order",
                        label: "Best line we found",
                        detail: `${days(total(plan(better)) + base)} over target`,
                        amount: cost(plan(better)),
                      },
                      {
                        value: "crew",
                        label: "Hire another crew",
                        detail: `$${crewCost}k in wages, ${days(total(plan(shops, 2)) + base)} over`,
                        amount: cost(plan(shops, 2), crewCost),
                      },
                    ]}
                  />
                  {option !== "keep" && (
                    <SwankButton
                      variant="primary"
                      className="mt-2 w-full"
                      onClick={() => {
                        if (option === "order") {
                          setShops(better)
                          setOption("keep")
                        }
                        toast(option === "order" ? "New line saved" : "Request sent to a second crew", {
                          tone: "success",
                          description: "Each site lead hears about the new dates.",
                        })
                      }}
                    >
                      Go with this
                    </SwankButton>
                  )}
                </div>
              </Panel>
            </div>
          </div>
          <Dialog
            open={Boolean(current)}
            onOpenChange={(value) => !value && setOpen(undefined)}
            title={current?.shop.name ?? ""}
            description={current && `${current.shop.city}, led by ${current.shop.lead}`}
            footer={<SwankButton onClick={() => setOpen(undefined)}>Close</SwankButton>}
          >
            {current && (
              <dl className="space-y-3 text-[13px]">
                {[
                  ["Target", day(current.shop.promised)],
                  ["Doors open", day(current.opens)],
                  ["Ready for walls", day(current.shop.prep)],
                  ["Idle time", days(current.waits)],
                  ["Over target", current.late ? days(current.late) : "No"],
                ].map(([term, value]) => (
                  <div key={term} className="flex justify-between">
                    <dt className="text-muted-foreground">{term}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Dialog>
          <Dialog
            open={Boolean(draft)}
            onOpenChange={(value) => !value && setDraft(undefined)}
            title="New gym"
            footer={
              <>
                <SwankButton onClick={() => setDraft(undefined)}>Cancel</SwankButton>
                <SwankButton
                  variant="primary"
                  disabled={!draft?.name.trim()}
                  onClick={() => {
                    if (!draft) return
                    setShops([
                      ...order,
                      {
                        id: crypto.randomUUID(),
                        name: draft.name.trim(),
                        city: "Ghent",
                        lead: "Emre Tunc",
                        prep: draft.prep,
                        crew: draft.crew,
                        finish: 5,
                        promised: draft.promised,
                      },
                    ])
                    setDraft(undefined)
                    toast("Gym added at the end of the line", { tone: "success" })
                  }}
                >
                  Add gym
                </SwankButton>
              </>
            }
          >
            {draft && (
              <div className="space-y-4">
                <TextField label="Name" value={draft.name} onValueChange={(name) => setDraft({ ...draft, name })} />
                <div className="grid gap-4 sm:grid-cols-3">
                  <NumberInput
                    label="Ready in"
                    unit="days"
                    min={0}
                    max={40}
                    value={draft.prep}
                    onValueChange={(prep) => setDraft({ ...draft, prep })}
                  />
                  <NumberInput
                    label="Walls take"
                    unit="days"
                    min={1}
                    max={14}
                    value={draft.crew}
                    onValueChange={(crew) => setDraft({ ...draft, crew })}
                  />
                  <NumberInput
                    label="Opens in"
                    unit="days"
                    min={1}
                    max={60}
                    value={draft.promised}
                    onValueChange={(promised) => setDraft({ ...draft, promised })}
                  />
                </div>
              </div>
            )}
          </Dialog>
        </>
      )}
      <Toaster />
    </AppShell>
  )
}
