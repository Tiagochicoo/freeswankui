"use client"

import * as React from "react"
import {
  ChartColumn,
  CircleDollarSign,
  Columns3,
  Contact,
  Droplets,
  House,
  Mail,
  Phone,
  Plus,
  StickyNote,
  Table2,
  Trash2,
  Trophy,
  X,
} from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { Badge, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { EmptyState } from "@/components/swank/empty-state"
import { DataTable } from "@/components/swank/data-table"
import { EventTimeline, type TimelineEvent } from "@/components/swank/event-timeline"
import { KanbanBoard } from "@/components/swank/kanban-board"
import { NumberInput } from "@/components/swank/number-input"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Select } from "@/components/swank/select"
import { SideSheet } from "@/components/swank/side-sheet"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

const stages = ["Qualified", "Demo", "Proposal", "Won"] as const
type Stage = (typeof stages)[number]
type Deal = {
  id: string
  name: string
  company: string
  value: number
  column: Stage
  owner: string
  close: Date
  chance: number
  log: TimelineEvent[]
}
const tone = { Qualified: "blue", Demo: "violet", Proposal: "amber", Won: "green" } as const
/** What a deal is likely worth when it reaches a stage. */
const usual = { Qualified: 20, Demo: 45, Proposal: 70, Won: 100 }
const people = ["Ana Beck", "Idris Kaplan", "Mina Okoye"]

const first: Deal[] = (
  [
    ["Oven upgrade", "Northfield Mill", 42000, "Proposal", 0, 12, 70, "They want delivery before spring.", "Dec 4"],
    ["Studio seats", "Studio Beck", 18500, "Demo", 1, 20, 45, "Asked about seats for freelancers.", "Dec 9"],
    ["Yearly plan", "Lantern Labs", 64000, "Qualified", 2, 35, 25, "Budget is set in January.", "Dec 21"],
    ["Two new sites", "Cedar Works", 31000, "Won", 0, -9, 100, "Signed for both sites.", "Nov 12"],
    ["Fleet tracking", "Fox Freight", 88000, "Demo", 1, 49, 40, "Wants to see 60 vans on one map.", "Dec 2"],
    ["Pilot program", "Tanabe Ceramics", 9600, "Proposal", 2, 8, 80, "One kiln first, then the other three.", "Nov 28"],
    ["Data import", "Bergline", 12400, "Qualified", 0, 30, 20, "Eleven years of spreadsheets.", "Dec 18"],
    ["Support add-on", "Snowdrop Inn", 7200, "Won", 1, -12, 100, "Weekend cover starts in January.", "Dec 1"],
    ["Second warehouse", "Marsh Dairy", 53500, "Proposal", 0, 26, 60, "Their lawyer has the contract.", "Nov 19"],
    ["Front desk tablets", "The Long Table", 5800, "Qualified", 2, 41, 15, "Met at the food fair.", "Dec 27"],
    ["Menu boards", "Plum Lane Bakery", 14900, "Demo", 0, 17, 55, "Loved the breakfast template.", "Dec 11"],
  ] as [string, string, number, Stage, number, number, number, string, string][]
).map(([name, company, value, column, owner, days, chance, note, made], i) => ({
  id: String(i),
  name,
  company,
  value,
  column,
  owner: people[owner],
  close: new Date(2026, 11, 31 + days),
  chance,
  log: [
    {
      id: "call",
      title: column === "Won" ? "Contract signed" : "Call logged",
      when: column === "Won" ? "Last week" : "Yesterday",
      text: note,
      tone: column === "Won" ? "green" : "blue",
    },
    { id: "mail", title: "Email opened", when: "Dec 28", text: "Prices for 2027" },
    { id: "made", title: "Deal created", when: made, text: "Came in from the website" },
  ],
}))

const money = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`
const short = (date: Date) => date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
const sum = (list: Deal[]) => list.reduce((total, deal) => total + deal.value, 0)

export function SalesPipeline() {
  const [active, setActive] = React.useState("Deals")
  const [deals, setDeals] = React.useState(first)
  const [view, setView] = React.useState<"Table" | "Board">("Table")
  const [stage, setStage] = React.useState<Stage>()
  const [picked, setPicked] = React.useState<string | undefined>("0")
  const [sheet, setSheet] = React.useState(false)
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [note, setNote] = React.useState("")
  const [adding, setAdding] = React.useState(false)
  const [draft, setDraft] = React.useState({ name: "", company: "", value: 10000, owner: people[0] })

  const deal = deals.find((item) => item.id === picked)
  const openDeals = deals.filter((item) => item.column !== "Won")
  const likely = openDeals.reduce((total, item) => total + (item.value * item.chance) / 100, 0)
  const show = (id: string) => {
    setPicked(id)
    setSheet(true)
    setNote("")
  }
  const change = (id: string, next: (item: Deal) => Deal) => setDeals(deals.map((item) => (item.id === id ? next(item) : item)))
  const moved = (item: Deal, column: Stage): Deal =>
    item.column === column
      ? item
      : {
          ...item,
          column,
          chance: usual[column],
          log: [{ id: crypto.randomUUID(), title: `Moved to ${column}`, when: "Just now", tone: column === "Won" ? "green" : "blue" }, ...item.log],
        }
  const move = (item: Deal, column: Stage) => {
    change(item.id, () => moved(item, column))
    if (column === "Won" && item.column !== "Won")
      toast(`${item.name} is won`, { tone: "success", description: `${money(item.value)} from ${item.company}` })
  }
  const remove = (ids: string[]) => {
    const before = deals
    setDeals(deals.filter((item) => !ids.includes(item.id)))
    setSelected(new Set())
    toast(ids.length === 1 ? "Deal deleted" : `${ids.length} deals deleted`, { action: { label: "Undo", onClick: () => setDeals(before) } })
  }
  const add = () => {
    if (!draft.name.trim() || !draft.company.trim()) return
    const id = crypto.randomUUID()
    setDeals([
      {
        ...draft,
        id,
        name: draft.name.trim(),
        company: draft.company.trim(),
        column: "Qualified",
        chance: usual.Qualified,
        close: new Date(2027, 1, 26),
        log: [{ id: "made", title: "Deal created", when: "Just now" }],
      },
      ...deals,
    ])
    setPicked(id)
    setStage(undefined)
    setAdding(false)
    setDraft({ ...draft, name: "", company: "" })
    toast(`${draft.name.trim()} is in the pipeline`, { tone: "success" })
  }

  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Pondskipper", mark: <Droplets />, tint: "bg-sky-600" }}
          active={active}
          onSelect={setActive}
          sections={[
            {
              items: [
                { label: "Home", icon: House },
                { label: "Deals", icon: CircleDollarSign, badge: openDeals.length },
                { label: "Contacts", icon: Contact },
                { label: "Calls", icon: Phone },
                { label: "Reports", icon: ChartColumn },
              ],
            },
          ]}
          user={{ name: "Ana Beck", detail: "Sales" }}
        />
      }
      title={<Breadcrumb items={["Pondskipper", active]} />}
      actions={
        <>
          <SwankButton size="sm" variant="primary" onClick={() => setAdding(true)}>
            <Plus />
            New deal
          </SwankButton>
          <ThemeToggle />
        </>
      }
      asideLabel="Deal"
      asideOpen={sheet}
      onAsideOpenChange={setSheet}
      aside={
        active === "Deals" &&
        deal && (
          <div className="flex h-full flex-col text-[13px]">
            <div className="flex h-13 shrink-0 items-center justify-between border-b border-border/70 pr-2 pl-5">
              <h2 className="truncate font-medium">{deal.name}</h2>
              <SwankButton variant="ghost" size="icon-sm" aria-label="Close deal" className="max-xl:hidden" onClick={() => setPicked(undefined)}>
                <X />
              </SwankButton>
            </div>
            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-5">
              <div>
                <p className="text-[28px] leading-9 font-semibold tracking-[-0.03em] tabular-nums">{money(deal.value)}</p>
                <p className="text-muted-foreground">{deal.company}</p>
                <div className="mt-4 flex gap-2">
                  {deal.column === "Won" ? (
                    <p className="flex h-8 flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-500/12 font-medium text-emerald-800 dark:text-emerald-300">
                      <Trophy aria-hidden className="size-3.5" />
                      Won
                    </p>
                  ) : (
                    <SwankButton variant="primary" className="flex-1" onClick={() => move(deal, stages[stages.indexOf(deal.column) + 1])}>
                      Move to {stages[stages.indexOf(deal.column) + 1].toLowerCase()}
                    </SwankButton>
                  )}
                  <SwankButton size="icon" aria-label={`Call ${deal.company}`} onClick={() => toast(`Calling ${deal.company}`)}>
                    <Phone />
                  </SwankButton>
                  <SwankButton size="icon" aria-label={`Email ${deal.company}`} onClick={() => toast(`A new email to ${deal.company}`)}>
                    <Mail />
                  </SwankButton>
                </div>
              </div>
              <div>
                <h3 className="mb-2 font-medium">Stage</h3>
                <div role="group" aria-label="Stage" className="flex gap-1">
                  {stages.map((name, i) => (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={deal.column === name}
                      onClick={() => move(deal, name)}
                      className="group flex-1 cursor-pointer rounded-md py-1.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span
                        className={cn(
                          "block h-1.5 rounded-full transition-colors",
                          i <= stages.indexOf(deal.column) ? tones[tone[deal.column]].solid : "bg-foreground/12 group-hover:bg-foreground/25"
                        )}
                      />
                      <span className={cn("mt-1.5 block truncate text-[11px]", deal.column === name ? "font-medium" : "text-muted-foreground")}>
                        {name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <dl className="space-y-2.5">
                {[
                  ["Owner", deal.owner],
                  [deal.column === "Won" ? "Closed" : "Expected close", short(deal.close)],
                  ["Chance", `${deal.chance}%`],
                  ["Likely worth", money((deal.value * deal.chance) / 100)],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="flex items-center gap-1.5 font-medium tabular-nums">
                      {label === "Owner" && <SwankAvatar aria-hidden name={value} className="size-5" />}
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div>
                <h3 className="mb-3 font-medium">Activity</h3>
                <EventTimeline label={`Activity on ${deal.name}`} events={deal.log} />
              </div>
            </div>
            <form
              className="flex shrink-0 items-center gap-2 border-t border-border/70 p-3"
              onSubmit={(event) => {
                event.preventDefault()
                if (!note.trim()) return
                change(deal.id, (item) => ({
                  ...item,
                  log: [
                    { id: crypto.randomUUID(), title: "Note", when: "Just now", text: note.trim(), icon: <StickyNote />, tone: "amber" },
                    ...item.log,
                  ],
                }))
                setNote("")
              }}
            >
              <input
                aria-label="Add a note"
                placeholder="Add a note"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                className="h-9 min-w-0 flex-1 rounded-lg bg-muted/60 px-3 outline-none focus:ring-2 focus:ring-ring pointer-coarse:text-base"
              />
              <SwankButton type="submit" disabled={!note.trim()}>
                Add
              </SwankButton>
            </form>
          </div>
        )
      }
    >
      {active !== "Deals" ? (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<CircleDollarSign />}
            title={`${active} goes here`}
            description="This screen shows the deals. Put your own page behind this link."
            action={
              <SwankButton size="sm" onClick={() => setActive("Deals")}>
                Back to the deals
              </SwankButton>
            }
          />
        </div>
      ) : (
        <>
          <div className="space-y-5 p-4 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="text-xl font-semibold tracking-[-0.02em]">Deals</h1>
                <p className="mt-0.5 text-[13px] text-muted-foreground">
                  <span className="font-medium text-foreground tabular-nums">{money(sum(openDeals))}</span> open, likely worth{" "}
                  <span className="font-medium text-foreground tabular-nums">{money(likely)}</span>
                </p>
              </div>
              <SegmentedControl
                label="View"
                value={view}
                onValueChange={setView}
                options={[
                  {
                    value: "Table",
                    label: (
                      <>
                        <Table2 />
                        Table
                      </>
                    ),
                  },
                  {
                    value: "Board",
                    label: (
                      <>
                        <Columns3 />
                        Board
                      </>
                    ),
                  },
                ]}
              />
            </div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {stages.map((name) => {
                const list = deals.filter((item) => item.column === name)
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={stage === name}
                    onClick={() => setStage(stage === name ? undefined : name)}
                    className="cursor-pointer rounded-2xl bg-card p-4 text-left text-[13px] shadow-xs ring-1 ring-border/70 transition-shadow outline-none hover:ring-foreground/20 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-foreground/70"
                  >
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <span aria-hidden className={cn("size-2 rounded-full", tones[tone[name]].solid)} />
                      {name}
                      <span className="ml-auto tabular-nums">{list.length}</span>
                    </span>
                    <span className="mt-1.5 block text-lg font-semibold tracking-[-0.02em] tabular-nums">{money(sum(list))}</span>
                    <span aria-hidden className="mt-2.5 block h-1 overflow-hidden rounded-full bg-foreground/8">
                      <span
                        className={cn(
                          "block h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none",
                          tones[tone[name]].solid
                        )}
                        style={{ width: `${(sum(list) / Math.max(1, sum(deals))) * 100}%` }}
                      />
                    </span>
                  </button>
                )
              })}
            </div>
            {view === "Board" ? (
              <KanbanBoard
                className="min-h-96 sm:[&>*]:min-w-48 max-sm:-mx-4 max-sm:w-auto max-sm:px-4 max-sm:[&>*]:min-w-[74vw]"
                label="Deals"
                columns={stages.filter((name) => !stage || name === stage).map((name) => ({ id: name, title: name, tone: tone[name] }))}
                cards={deals.filter((item) => !stage || item.column === stage)}
                onCardsChange={(next) =>
                  setDeals([
                    ...next.map((item) => {
                      const before = deals.find((old) => old.id === item.id)!
                      return moved(before, item.column)
                    }),
                    ...deals.filter((item) => stage && item.column !== stage),
                  ])
                }
                cardLabel={(item) => item.name}
                renderCard={(item) => (
                  <>
                    <button
                      type="button"
                      onClick={() => show(item.id)}
                      className="cursor-pointer rounded-sm text-left font-medium underline-offset-3 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {item.name}
                    </button>
                    <p className="text-xs text-muted-foreground">{item.company}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-semibold tabular-nums">{money(item.value)}</span>
                      <SwankAvatar name={item.owner} className="size-6" />
                    </div>
                  </>
                )}
              />
            ) : (
              <DataTable
                label="Deals"
                noun="deals"
                rows={deals.filter((item) => !stage || item.column === stage)}
                getRowId={(row) => row.id}
                getRowLabel={(row) => row.name}
                selected={selected}
                onSelectedChange={setSelected}
                empty="No deals in this stage."
                actions={
                  <SwankButton size="sm" onClick={() => remove([...selected])}>
                    <Trash2 />
                    Delete
                  </SwankButton>
                }
                columns={[
                  {
                    id: "name",
                    header: "Deal",
                    sortValue: (row) => row.name,
                    className: "max-sm:w-full max-sm:max-w-0 max-sm:py-2.5",
                    cell: (row) => (
                      <button
                        type="button"
                        aria-current={row.id === picked || undefined}
                        onClick={() => show(row.id)}
                        className="block max-w-full cursor-pointer rounded-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="block truncate font-medium underline-offset-3 hover:underline">{row.name}</span>
                        <span className="block truncate text-xs text-muted-foreground sm:hidden">{row.company}</span>
                      </button>
                    ),
                  },
                  { id: "company", header: "Company", className: "max-sm:hidden", sortValue: (row) => row.company, cell: (row) => row.company },
                  {
                    id: "stage",
                    header: "Stage",
                    className: "max-sm:hidden",
                    sortValue: (row) => stages.indexOf(row.column),
                    cell: (row) => (
                      <Badge appearance="outline" tone={tone[row.column]}>
                        {row.column}
                      </Badge>
                    ),
                  },
                  {
                    id: "value",
                    header: "Value",
                    align: "end",
                    className: "max-sm:pr-4",
                    sortValue: (row) => row.value,
                    cell: (row) => (
                      <>
                        <span className="font-medium">{money(row.value)}</span>
                        <Badge appearance="outline" tone={tone[row.column]} className="mt-1 ml-auto flex w-fit sm:hidden">
                          {row.column}
                        </Badge>
                      </>
                    ),
                  },
                  {
                    id: "chance",
                    header: "Chance",
                    className: "max-md:hidden",
                    sortValue: (row) => row.chance,
                    cell: (row) => (
                      <span className="flex items-center gap-2 tabular-nums">
                        <span aria-hidden className="h-1.5 w-12 overflow-hidden rounded-full bg-foreground/10">
                          <span className={cn("block h-full rounded-full", tones[tone[row.column]].solid)} style={{ width: `${row.chance}%` }} />
                        </span>
                        {row.chance}%
                      </span>
                    ),
                  },
                  {
                    id: "close",
                    header: "Close",
                    align: "end",
                    className: "pr-4 max-md:hidden",
                    sortValue: (row) => row.close.getTime(),
                    cell: (row) => <span className="text-muted-foreground">{short(row.close)}</span>,
                  },
                ]}
              />
            )}
          </div>
          <SideSheet
            open={adding}
            onOpenChange={setAdding}
            title="New deal"
            description="It starts in Qualified."
            footer={
              <>
                <SwankButton onClick={() => setAdding(false)}>Cancel</SwankButton>
                <SwankButton variant="primary" disabled={!draft.name.trim() || !draft.company.trim()} onClick={add}>
                  Add deal
                </SwankButton>
              </>
            }
          >
            <form
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault()
                add()
              }}
            >
              <TextField label="Deal" value={draft.name} onValueChange={(name) => setDraft({ ...draft, name })} placeholder="What are they buying?" />
              <TextField label="Company" value={draft.company} onValueChange={(company) => setDraft({ ...draft, company })} />
              <NumberInput
                label="Value in dollars"
                value={draft.value}
                min={0}
                step={500}
                onValueChange={(value) => setDraft({ ...draft, value: value ?? 0 })}
              />
              <Select
                label="Owner"
                value={draft.owner}
                options={people.map((value) => ({ value, label: value }))}
                onValueChange={(owner) => setDraft({ ...draft, owner })}
              />
              <button type="submit" className="hidden" tabIndex={-1} aria-hidden />
            </form>
          </SideSheet>
        </>
      )}
      <Toaster className="xl:right-84" />
    </AppShell>
  )
}
