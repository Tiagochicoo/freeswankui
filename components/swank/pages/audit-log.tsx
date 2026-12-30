"use client"

import * as React from "react"
import { Activity, Boxes, Download, Globe, History, Package, Plug, Search, Settings, ShoppingBag, Store, UserRound, Users, Zap } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { DataTable, type Column } from "@/components/swank/data-table"
import { MenuSelect } from "@/components/swank/menu-select"
import { StatusPill, type StatusTone } from "@/components/swank/status-pill"
import { ThemeToggle } from "@/components/swank/theme-toggle"

const sections: NavSection[] = [
  { label: "Store", items: [{ label: "Storefront", icon: Store }, { label: "Orders", icon: ShoppingBag, badge: 12 }, { label: "Products", icon: Package }, { label: "Inventory", icon: Boxes }] },
  { label: "People", items: [{ label: "Customers", icon: Users }, { label: "Staff", icon: UserRound }] },
  { label: "System", items: [{ label: "Domains", icon: Globe }, { label: "Automations", icon: Zap }, { label: "Integrations", icon: Plug }, { label: "Audit log", icon: History }, { label: "Settings", icon: Settings }] },
]

type Entry = { id: string; type: string; subject: string; verb: string; status: string; tone: StatusTone; author: string; at: Date }

const events: [type: string, subject: string, verb: string, status: string, tone: StatusTone][] = [
  ["Orders", "Order #2047", "marked as", "Fulfilled", "success"],
  ["Products", "Product “Linen Apron”", "marked as", "Active", "success"],
  ["Staff", "Staff “Noah Lind”", "updated with", "New role", "info"],
  ["Orders", "Order #2041", "marked as", "Refunded", "danger"],
  ["Products", "Product “Stoneware Mug”", "updated with", "New price", "info"],
  ["Customers", "Customer “Sara Costa”", "marked as", "Added", "success"],
  ["Apps", "App “Mail Sync”", "marked as", "Installed", "success"],
  ["Orders", "Order #2033", "moved to", "Archived", "neutral"],
  ["Products", "Product “Oak Board”", "marked as", "Low stock", "warning"],
  ["Apps", "App “Old Importer”", "marked as", "Removed", "danger"],
  ["Customers", "Customer “Leo Park”", "updated with", "New email", "info"],
]
const people = ["Ana Beck", "Omar Haddad", "Julia Stone", "Kenji Mori"]
const latest = Date.UTC(2026, 11, 29, 16, 42, 10)

const entries: Entry[] = Array.from({ length: 128 }, (_, i) => {
  const [type, subject, verb, status, tone] = events[i % events.length]
  return { id: String(i), type, subject, verb, status, tone, author: people[(i * 7 + (i >> 2)) % people.length], at: new Date(latest - i * 7_013_000) }
})

const stamp = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "medium", timeZone: "UTC" })
const types = ["Any activity", "Orders", "Products", "Customers", "Staff", "Apps"] as const
const authors = ["Any author", ...people]
const spans = { "Last 7 days": 7, "Last 3 days": 3, "Last 24 hours": 1 }
type Span = keyof typeof spans

const columns: Column<Entry>[] = [
  {
    id: "activity",
    header: "Activity",
    sortValue: (e) => e.subject,
    cell: (e) => (
      <span className="flex items-center gap-1.5">
        <span className="font-medium">{e.subject}</span>
        <span className="text-muted-foreground">{e.verb}</span>
        <StatusPill tone={e.tone}>{e.status}</StatusPill>
      </span>
    ),
  },
  {
    id: "author",
    header: "Author",
    sortValue: (e) => e.author,
    cell: (e) => <span className="flex items-center gap-2"><SwankAvatar name={e.author} className="size-5 text-[8px]" />{e.author}</span>,
  },
  { id: "time", header: "Time (UTC)", sortValue: (e) => e.at.getTime(), cell: (e) => <span className="text-muted-foreground tabular-nums">{stamp.format(e.at)}</span> },
]

function downloadCsv(rows: Entry[]) {
  const quote = (value: string) => `"${value.replaceAll('"', '""')}"`
  const lines = rows.map((e) => [`${e.subject} ${e.verb} ${e.status}`, e.author, e.at.toISOString()].map(quote).join(","))
  const url = URL.createObjectURL(new Blob([["Activity,Author,Time", ...lines].join("\n")], { type: "text/csv" }))
  Object.assign(document.createElement("a"), { href: url, download: "audit-log.csv" }).click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function AuditLog() {
  const [active, setActive] = React.useState("Audit log")
  const [query, setQuery] = React.useState("")
  const [type, setType] = React.useState<(typeof types)[number]>(types[0])
  const [author, setAuthor] = React.useState(authors[0])
  const [span, setSpan] = React.useState<Span>("Last 7 days")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())

  const rows = React.useMemo(() => {
    const words = query.trim().toLowerCase()
    return entries.filter(
      (e) =>
        (type === types[0] || e.type === type) &&
        (author === authors[0] || e.author === author) &&
        e.at.getTime() > latest - spans[span] * 86_400_000 &&
        `${e.subject} ${e.status} ${e.author}`.toLowerCase().includes(words)
    )
  }, [query, type, author, span])
  const picked = rows.filter((e) => selected.has(e.id))
  const filter = <T,>(set: (value: T) => void) => (value: T) => {
    set(value)
    setSelected(new Set())
  }

  return (
    <AppShell
      sidebar={<AppSidebar workspace={{ name: "Tidewater Goods", mark: <Store /> }} sections={sections} active={active} onSelect={setActive} user={{ name: "Ana Beck", detail: "Administrator" }} />}
      title={<Breadcrumb items={["System", "Audit log"]} />}
      actions={<ThemeToggle />}
    >
      <div className="mx-auto max-w-6xl p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold tracking-[-0.02em]">Audit log</h1>
            <p className="mt-0.5 text-[13px] text-muted-foreground">Every change made in your store, newest first.</p>
          </div>
          <SwankButton onClick={() => downloadCsv(picked.length ? picked : rows)}>
            <Download />
            {picked.length ? `Export ${picked.length} as CSV` : "Export as CSV"}
          </SwankButton>
        </div>
        <div className="my-4 flex flex-wrap items-center gap-2">
          <MenuSelect label="Activity" icon={<Activity className="text-muted-foreground" />} options={types} value={type} onValueChange={filter(setType)} />
          <MenuSelect label="Author" icon={<UserRound className="text-muted-foreground" />} options={authors} value={author} onValueChange={filter(setAuthor)} />
          <MenuSelect label="Time" icon={<History className="text-muted-foreground" />} options={Object.keys(spans) as Span[]} value={span} onValueChange={filter(setSpan)} />
          <label className="flex h-8 w-full items-center gap-2 rounded-lg bg-background px-2.5 shadow-xs ring-1 ring-border ring-inset focus-within:ring-2 focus-within:ring-ring sm:ml-auto sm:w-64 dark:bg-input/30">
            <Search aria-hidden className="size-3.5 text-muted-foreground" />
            <input
              type="search"
              aria-label="Search activity"
              placeholder="Search activity or author"
              value={query}
              onChange={(event) => filter(setQuery)(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground"
            />
          </label>
        </div>
        <DataTable label="Audit log" noun="activities" rows={rows} columns={columns} getRowId={(e) => e.id} getRowLabel={(e) => e.subject} selected={selected} onSelectedChange={setSelected} />
      </div>
    </AppShell>
  )
}
