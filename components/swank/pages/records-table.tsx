"use client"

import * as React from "react"
import { CalendarClock, ChevronDown, Download, Mail, Phone, Plus, Search, SearchX, Store, Trash2 } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { DataTable } from "@/components/swank/data-table"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { EmptyState } from "@/components/swank/empty-state"
import { EventTimeline } from "@/components/swank/event-timeline"
import { FilterMenu, type Filters } from "@/components/swank/filter-menu"
import { Select } from "@/components/swank/select"
import { SideSheet } from "@/components/swank/side-sheet"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { UnderlineTabs } from "@/components/swank/underline-tabs"

type Status = "Lead" | "Trial order" | "Regular" | "Paused"
type Shop = {
  id: string
  name: string
  city: string
  buyer: string
  /** Days until the next meeting. Empty when none is planned. */
  meeting?: number
  owner: string
  status: Status
  /** What they order in a year, in dollars. */
  value: number
  last: string
}
const tones = { Lead: "blue", "Trial order": "amber", Regular: "green", Paused: "gray" } as const
const statuses = Object.keys(tones) as Status[]
const owners = ["Ana Beck", "Idris Kaplan", "Mina Okoye"]
const first: Shop[] = (
  [
    ["Northfield Mill", "Leeds", "Julia Stone", 0, "Ana Beck", "Regular", 48200, "Dec 21"],
    ["Gable and Finn", "Bristol", "Rory Finn", 1, "Idris Kaplan", "Trial order", 6400, "Dec 14"],
    ["Sprocket Row", "Leeds", "Dana Holt", 6, "Mina Okoye", "Regular", 31750, "Dec 18"],
    ["Mudlark Pottery", "Margate", "Elsie Marr", undefined, "Ana Beck", "Paused", 9800, "Aug 30"],
    ["Tin Roof Radio", "Bristol", "Sam Adair", 2, "Idris Kaplan", "Lead", 12000, ""],
    ["Velvet Pedal", "York", "Noor Aziz", 13, "Mina Okoye", "Regular", 22340, "Dec 9"],
    ["Nine Acre Farm", "Hexham", "Will Parry", 1, "Ana Beck", "Regular", 87900, "Dec 28"],
    ["Osk Masonry", "York", "Greta Osk", undefined, "Idris Kaplan", "Lead", 4500, ""],
    ["Snowdrop Inn", "Hexham", "Tom Reed", 8, "Mina Okoye", "Trial order", 15600, "Dec 11"],
    ["Salt and Line", "Margate", "Carla Pinto", 3, "Ana Beck", "Regular", 54120, "Dec 23"],
    ["Otter Paints", "Leeds", "Leo Marsh", 20, "Idris Kaplan", "Lead", 18000, ""],
    ["Tram Maps", "Bristol", "Ida Vos", 5, "Mina Okoye", "Trial order", 3900, "Dec 16"],
    ["Pebble and Post", "Margate", "Leela Varma", undefined, "Ana Beck", "Regular", 27480, "Nov 27"],
    ["The Long Table", "York", "Ryo Tanabe", 2, "Mina Okoye", "Regular", 63300, "Dec 27"],
  ] as [string, string, string, number | undefined, string, Status, number, string][]
).map(([name, city, buyer, meeting, owner, status, value, last]) => ({ id: name, name, city, buyer, meeting, owner, status, value, last }))

const views = {
  all: { label: "Every shop", test: () => true },
  week: { label: "This week", test: (shop: Shop) => shop.meeting !== undefined && shop.meeting <= 6 },
  leads: { label: "New leads", test: (shop: Shop) => shop.status === "Lead" },
  big: { label: "Over $40k", test: (shop: Shop) => shop.value > 40000 },
}
type View = keyof typeof views

const money = (value: number) => `$${value.toLocaleString("en-US")}`
const today = new Date(2026, 11, 30)
const day = (days: number) => {
  if (days === 0) return "Today, 14:30"
  if (days === 1) return "Tomorrow"
  return new Date(today.getFullYear(), today.getMonth(), today.getDate() + days).toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

export function RecordsTable() {
  const [shops, setShops] = React.useState(first)
  const [view, setView] = React.useState<View>("all")
  const [filters, setFilters] = React.useState<Filters>({})
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [query, setQuery] = React.useState("")
  const [picked, setPicked] = React.useState<string>()
  const [open, setOpen] = React.useState(false)
  const [adding, setAdding] = React.useState(false)
  const [draft, setDraft] = React.useState({ name: "", buyer: "", city: "Leeds", owner: owners[0] })

  const has = (group: string, value: string) => !filters[group]?.length || filters[group].includes(value)
  const found = shops.filter(
    (shop) =>
      `${shop.name} ${shop.buyer} ${shop.city}`.toLowerCase().includes(query.trim().toLowerCase()) &&
      has("Status", shop.status) &&
      has("Owner", shop.owner)
  )
  const rows = found.filter(views[view].test)
  const total = rows.reduce((sum, shop) => sum + shop.value, 0)
  const shop = shops.find((item) => item.id === picked)
  const change = (ids: string[], next: Partial<Shop>) => setShops(shops.map((item) => (ids.includes(item.id) ? { ...item, ...next } : item)))
  const remove = (ids: string[]) => {
    const before = shops
    setShops(shops.filter((item) => !ids.includes(item.id)))
    setSelected(new Set())
    setOpen(false)
    toast(ids.length === 1 ? `${ids[0]} is off the list` : `${ids.length} shops are off the list`, {
      action: { label: "Undo", onClick: () => setShops(before) },
    })
  }
  const add = () => {
    const name = draft.name.trim()
    if (!name || shops.some((item) => item.id === name)) return
    setShops([{ ...draft, id: name, name, buyer: draft.buyer.trim() || "No buyer yet", status: "Lead", value: 0, last: "" }, ...shops])
    setView("all")
    setAdding(false)
    setDraft({ ...draft, name: "", buyer: "" })
    toast(`${name} is on the list`, { tone: "success" })
  }
  const download = () => {
    const quote = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`
    const csv = [
      ["Shop", "City", "Buyer", "Next meeting", "Owner", "Status", "Per year"],
      ...rows.map((r) => [r.name, r.city, r.buyer, r.meeting === undefined ? "" : day(r.meeting), r.owner, r.status, r.value]),
    ]
      .map((row) => row.map(quote).join(","))
      .join("\n")
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }))
    Object.assign(document.createElement("a"), { href: url, download: "shops.csv" }).click()
    URL.revokeObjectURL(url)
    toast(`${rows.length} shops exported`, { description: "shops.csv" })
  }
  const statusMenu = (item: Shop) => (
    <DropdownMenu
      label={`Status of ${item.name}`}
      trigger={
        <>
          <Badge tone={tones[item.status]}>{item.status}</Badge>
          <ChevronDown
            aria-hidden
            className="size-3! text-muted-foreground opacity-0 group-hover/status:opacity-100 group-focus-visible/status:opacity-100"
          />
        </>
      }
      triggerProps={{ variant: "ghost", size: "sm", className: "group/status -ml-1 gap-1 px-1" }}
      items={statuses.map((label) => ({ label, checked: label === item.status, onSelect: () => change([item.id], { status: label }) }))}
    />
  )

  return (
    <div className="min-h-dvh bg-background text-sm text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-13 max-w-6xl items-center gap-2 px-4 sm:px-8">
          <span
            aria-hidden
            className="flex size-6 items-center justify-center rounded-[7px] bg-teal-700 bg-linear-to-b from-white/25 to-white/0 text-white shadow-[0_1px_2px_rgb(0_0_0/0.2)]"
          >
            <Store className="size-3.5" />
          </span>
          <span className="text-[13px] font-medium">Wholesale</span>
          <div className="ml-auto flex items-center gap-1.5">
            <SwankButton size="sm" onClick={download} disabled={!rows.length} aria-label="Export">
              <Download />
              <span className="max-sm:hidden">Export</span>
            </SwankButton>
            <SwankButton size="sm" variant="primary" onClick={() => setAdding(true)}>
              <Plus />
              Add shop
            </SwankButton>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 pt-7 pb-12 sm:px-8 sm:pt-10">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-[-0.02em]">Shops we supply</h1>
            <p className="mt-1 text-[13px] text-muted-foreground">Who buys from us, who looks after them and when you meet next.</p>
          </div>
          <dl className="flex gap-6 text-[13px] sm:gap-8 sm:text-right">
            {[
              ["In this list", String(rows.length)],
              ["Orders a year", money(total)],
              ["Average shop", money(rows.length ? Math.round(total / rows.length) : 0)],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-0.5 text-base font-semibold tracking-[-0.01em] tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <UnderlineTabs
          className="mt-6"
          label="View"
          value={view}
          onValueChange={setView}
          tabs={(Object.keys(views) as View[]).map((value) => ({ value, label: views[value].label, count: found.filter(views[value].test).length }))}
        />
        <div className="my-4 flex items-center gap-2">
          <label className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg px-2.5 text-[13px] ring-1 ring-border focus-within:ring-2 focus-within:ring-ring sm:max-w-64 dark:bg-input/30 pointer-coarse:h-10">
            <Search aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
            <input
              aria-label="Search shops"
              placeholder="Shop, buyer or city"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent outline-none pointer-coarse:text-base"
            />
          </label>
          <FilterMenu
            groups={[
              { name: "Status", options: statuses },
              { name: "Owner", options: owners },
            ]}
            value={filters}
            onValueChange={setFilters}
          />
        </div>
        <DataTable
          label="Shops"
          noun="shops"
          rows={rows}
          getRowId={(row) => row.id}
          getRowLabel={(row) => row.name}
          selected={selected}
          onSelectedChange={setSelected}
          defaultSort={{ id: "meeting" }}
          empty={
            <EmptyState
              icon={<SearchX />}
              title="No shop fits"
              description="Try another word, or clear what you filtered by."
              action={
                <SwankButton
                  size="sm"
                  onClick={() => {
                    setQuery("")
                    setFilters({})
                    setView("all")
                  }}
                >
                  Show every shop
                </SwankButton>
              }
            />
          }
          actions={
            <>
              <DropdownMenu
                label="Set status"
                trigger={
                  <>
                    Set status
                    <ChevronDown />
                  </>
                }
                triggerProps={{ size: "sm" }}
                items={statuses.map((label) => ({ label, onSelect: () => change([...selected], { status: label }) }))}
              />
              <SwankButton size="sm" onClick={() => remove([...selected])}>
                <Trash2 />
                Remove
              </SwankButton>
            </>
          }
          columns={[
            {
              id: "name",
              header: "Shop",
              sortValue: (row) => row.name,
              className: "max-sm:w-full max-sm:max-w-0 max-sm:py-2.5",
              cell: (row) => (
                <button
                  type="button"
                  onClick={() => {
                    setPicked(row.id)
                    setOpen(true)
                  }}
                  className="group flex w-full min-w-0 cursor-pointer items-center gap-2.5 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <SwankAvatar aria-hidden shape="square" name={row.name} className="size-6 max-sm:size-8" />
                  <span className="min-w-0">
                    <span className="block truncate font-medium underline-offset-3 group-hover:underline">{row.name}</span>
                    <span className="block truncate text-xs text-muted-foreground sm:hidden">
                      {row.city} · {row.meeting === undefined ? "no meeting" : day(row.meeting)}
                    </span>
                  </span>
                </button>
              ),
            },
            { id: "city", header: "City", sortValue: (row) => row.city, className: "max-md:hidden", cell: (row) => row.city },
            {
              id: "meeting",
              header: "Next meeting",
              sortValue: (row) => row.meeting,
              className: "max-sm:hidden",
              cell: (row) =>
                row.meeting === undefined ? (
                  <span className="text-muted-foreground">None planned</span>
                ) : (
                  <span className={row.meeting <= 1 ? "font-medium" : undefined}>{day(row.meeting)}</span>
                ),
            },
            {
              id: "owner",
              header: "Owner",
              sortValue: (row) => row.owner,
              className: "max-lg:hidden",
              cell: (row) => (
                <span className="flex items-center gap-2">
                  <SwankAvatar aria-hidden name={row.owner} className="size-5" />
                  {row.owner}
                </span>
              ),
            },
            { id: "status", header: "Status", sortValue: (row) => statuses.indexOf(row.status), className: "max-sm:hidden", cell: statusMenu },
            {
              id: "last",
              header: "Last order",
              className: "max-md:hidden",
              cell: (row) => <span className="text-muted-foreground tabular-nums">{row.last || "Not yet"}</span>,
            },
            {
              id: "value",
              header: "Per year",
              align: "end",
              sortValue: (row) => row.value,
              className: "max-sm:pr-4 sm:pr-4",
              cell: (row) => (
                <>
                  <span className="font-medium">{money(row.value)}</span>
                  <Badge tone={tones[row.status]} className="mt-1 ml-auto flex w-fit sm:hidden">
                    {row.status}
                  </Badge>
                </>
              ),
            },
          ]}
        />
      </main>

      <SideSheet
        open={open}
        onOpenChange={setOpen}
        title={shop?.name ?? ""}
        description={shop && `${shop.buyer}, ${shop.city}`}
        footer={
          shop && (
            <>
              <SwankButton variant="ghost" className="mr-auto" onClick={() => remove([shop.id])}>
                <Trash2 />
                Remove
              </SwankButton>
              <SwankButton variant="primary" onClick={() => setOpen(false)}>
                Done
              </SwankButton>
            </>
          )
        }
      >
        {shop && (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  ["Call", Phone, `Calling ${shop.buyer}`],
                  ["Email", Mail, `A new email to ${shop.buyer}`],
                  ["Meet", CalendarClock, ""],
                ] as const
              ).map(([label, Icon, message]) => (
                <SwankButton
                  key={label}
                  onClick={() => {
                    if (label === "Meet") {
                      change([shop.id], { meeting: 1 })
                      toast(`${shop.name} is in for tomorrow`, { tone: "success" })
                    } else toast(message)
                  }}
                >
                  <Icon />
                  {label}
                </SwankButton>
              ))}
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-border/70 ring-1 ring-border/70 *:bg-popover *:p-3">
              {[
                ["Orders a year", money(shop.value)],
                ["Last order", shop.last || "Not yet"],
                ["Next meeting", shop.meeting === undefined ? "None planned" : day(shop.meeting)],
                ["City", shop.city],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 font-medium tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="grid gap-4 sm:grid-cols-2">
              <Select
                label="Status"
                value={shop.status}
                options={statuses.map((value) => ({ value, label: value }))}
                onValueChange={(value) => change([shop.id], { status: value as Status })}
              />
              <Select
                label="Owner"
                value={shop.owner}
                options={owners.map((value) => ({ value, label: value }))}
                onValueChange={(value) => change([shop.id], { owner: value })}
              />
            </div>
            <div>
              <h3 className="mb-3 font-medium">Lately</h3>
              <EventTimeline
                label={`What happened with ${shop.name}`}
                events={[
                  ...(shop.last
                    ? [
                        {
                          id: "order",
                          title: "Ordered again",
                          when: shop.last,
                          text: "Two crates of mugs and a box of linen",
                          tone: "green" as const,
                        },
                      ]
                    : []),
                  { id: "call", title: `${shop.owner} called ${shop.buyer}`, when: "Dec 8", text: "They want samples of the spring colors." },
                  { id: "start", title: "Added to the list", when: "Sep 2" },
                ]}
              />
            </div>
          </div>
        )}
      </SideSheet>

      <SideSheet
        open={adding}
        onOpenChange={setAdding}
        title="Add a shop"
        description="It starts as a lead."
        footer={
          <>
            <SwankButton onClick={() => setAdding(false)}>Cancel</SwankButton>
            <SwankButton variant="primary" disabled={!draft.name.trim() || shops.some((item) => item.id === draft.name.trim())} onClick={add}>
              Add shop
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
          <TextField
            label="Shop"
            value={draft.name}
            onValueChange={(name) => setDraft({ ...draft, name })}
            error={shops.some((item) => item.id === draft.name.trim()) ? "This shop is already on the list." : undefined}
          />
          <TextField label="Buyer" optional value={draft.buyer} onValueChange={(buyer) => setDraft({ ...draft, buyer })} />
          <Select
            label="City"
            value={draft.city}
            options={["Leeds", "Bristol", "York", "Margate", "Hexham"].map((value) => ({ value, label: value }))}
            onValueChange={(city) => setDraft({ ...draft, city })}
          />
          <Select
            label="Owner"
            value={draft.owner}
            options={owners.map((value) => ({ value, label: value }))}
            onValueChange={(owner) => setDraft({ ...draft, owner })}
          />
          <button type="submit" className="hidden" tabIndex={-1} aria-hidden />
        </form>
      </SideSheet>
      <Toaster />
    </div>
  )
}
