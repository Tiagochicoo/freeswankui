"use client"

import * as React from "react"
import {
  Activity,
  Boxes,
  Download,
  Globe,
  History,
  Package,
  Plug,
  Search,
  Settings,
  ShoppingBag,
  Store,
  UserRound,
  Users,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { DataTable, type Column } from "@/components/swank/data-table"
import { EmptyState } from "@/components/swank/empty-state"
import { MenuSelect } from "@/components/swank/menu-select"
import { Badge, type BadgeTone } from "@/components/swank/badge"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

const sections: NavSection[] = [
  {
    label: "Store",
    items: [
      { label: "Storefront", icon: Store },
      { label: "Orders", icon: ShoppingBag, badge: 12 },
      { label: "Products", icon: Package },
      { label: "Inventory", icon: Boxes },
    ],
  },
  {
    label: "People",
    items: [
      { label: "Customers", icon: Users },
      { label: "Staff", icon: UserRound },
    ],
  },
  {
    label: "System",
    items: [
      { label: "Domains", icon: Globe },
      { label: "Automations", icon: Zap },
      { label: "Integrations", icon: Plug },
      { label: "Audit log", icon: History },
      { label: "Settings", icon: Settings },
    ],
  },
]

type Entry = { id: string; type: string; subject: string; verb: string; status: string; tone: BadgeTone; author: string; at: Date }

const events: [type: string, subject: string, verb: string, status: string, tone: BadgeTone][] = [
  ["Orders", "Parcel 6612", "left the shop", "On its way", "green"],
  ["Products", "Walnut stool", "is back on the site", "In stock", "green"],
  ["Staff", "Noah Vester", "can now approve refunds", "More access", "blue"],
  ["Orders", "Parcel 6598", "came back damaged", "Money returned", "red"],
  ["Products", "Speckled bowl", "went from $24 to $28", "Repriced", "blue"],
  ["Customers", "Greenhouse Cafe", "opened a trade account", "Welcome", "green"],
  ["Apps", "Label printer", "was paired with the packing desk", "Paired", "green"],
  ["Orders", "Parcel 6571", "was signed for at the door", "Finished", "gray"],
  ["Products", "Beeswax candle", "is down to the last 6", "Running out", "amber"],
  ["Apps", "Old stock counter", "lost its connection", "Unplugged", "red"],
  ["Customers", "Dora Finley", "moved to a new address", "Details changed", "blue"],
]
const people = ["Ana Beck", "Idris Kaplan", "Julia Stone", "Ryo Tanabe"]
const latest = Date.UTC(2026, 11, 29, 16, 42, 10)

const entries: Entry[] = Array.from({ length: 128 }, (_, i) => {
  const [type, subject, verb, status, tone] = events[i % events.length]
  return {
    id: String(i),
    type,
    subject,
    verb,
    status,
    tone,
    author: people[(i * 7 + (i >> 2)) % people.length],
    at: new Date(latest - i * 7_013_000),
  }
})

const day = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" })
const time = new Intl.DateTimeFormat("en-GB", { timeStyle: "medium", timeZone: "UTC" })
const icons: Record<string, LucideIcon> = { Orders: ShoppingBag, Products: Package, Customers: Users, Staff: UserRound, Apps: Plug }
const types = ["Everything", "Orders", "Products", "Customers", "Staff", "Apps"] as const
const authors = ["Everyone", ...people]
const spans = { "Last 7 days": 7, "Last 3 days": 3, "Last 24 hours": 1 }
type Span = keyof typeof spans

const columns = (open: (subject: string) => void): Column<Entry>[] => [
  {
    id: "activity",
    header: "What happened",
    sortValue: (e) => e.subject,
    cell: (e) => (
      <span className="flex items-center gap-1.5 max-sm:flex-wrap max-sm:gap-y-1 max-sm:py-2.5 max-sm:whitespace-normal">
        <button
          type="button"
          onClick={() => open(e.subject)}
          className="rounded-sm font-medium decoration-foreground/30 underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        >
          {e.subject}
        </button>
        <span className="text-muted-foreground">{e.verb}</span>
        <Badge appearance="outline" tone={e.tone}>
          {e.status}
        </Badge>
        <span className="basis-full text-xs text-muted-foreground tabular-nums sm:hidden">
          {e.author}, {day.format(e.at)} {time.format(e.at)}
        </span>
      </span>
    ),
  },
  {
    id: "author",
    className: "max-sm:hidden",
    header: "Who",
    sortValue: (e) => e.author,
    cell: (e) => (
      <span className="flex items-center gap-2">
        <SwankAvatar name={e.author} className="size-5" />
        {e.author}
      </span>
    ),
  },
  {
    id: "time", className: "max-sm:hidden",
    header: "Time (UTC)",
    sortValue: (e) => e.at.getTime(),
    cell: (e) => (
      <span className="tabular-nums">
        <span className="text-muted-foreground">{day.format(e.at)}</span> {time.format(e.at)}
      </span>
    ),
  },
]

function downloadCsv(rows: Entry[]) {
  const quote = (value: string) => `"${value.replaceAll('"', '""')}"`
  const lines = rows.map((e) => [`${e.subject} ${e.verb} ${e.status}`, e.author, e.at.toISOString()].map(quote).join(","))
  const url = URL.createObjectURL(new Blob([["What happened,Who,Time", ...lines].join("\n")], { type: "text/csv" }))
  Object.assign(document.createElement("a"), { href: url, download: "audit-log.csv" }).click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const log = "Audit log"

export function AuditLog() {
  const [tabs, setTabs] = React.useState(["Parcel 6612", "Walnut stool"])
  const [tab, setTab] = React.useState(log)
  const search = React.useRef<HTMLInputElement>(null)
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
        (tab === log || e.subject === tab) &&
        (type === types[0] || e.type === type) &&
        (author === authors[0] || e.author === author) &&
        e.at.getTime() > latest - spans[span] * 86_400_000 &&
        `${e.subject} ${e.verb} ${e.status} ${e.author}`.toLowerCase().includes(words)
    )
  }, [query, type, author, span, tab])
  const select = (next: string) => {
    setTab(next)
    setSelected(new Set())
  }
  const open = (subject: string) => {
    if (!tabs.includes(subject)) setTabs([...tabs.slice(-3), subject])
    select(subject)
  }
  const close = (subject: string) => {
    setTabs(tabs.filter((t) => t !== subject))
    if (tab === subject) select(log)
  }

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || (event.target as HTMLElement).closest("input, textarea, select, [contenteditable]")) return
      event.preventDefault()
      search.current?.focus()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  const picked = rows.filter((e) => selected.has(e.id))
  const filter =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value)
      setSelected(new Set())
    }

  return (
    <AppShell
      variant="inset"
      top={
        <nav aria-label="Open records" className="flex min-w-0 gap-1.5 overflow-x-auto p-px [scrollbar-width:none]">
          {[log, ...tabs].map((name) => {
            const Icon = icons[events.find(([, subject]) => subject === name)?.[0] ?? ""] ?? History
            const current = name === tab
            return (
              <div
                key={name}
                className={cn(
                  "group/tab flex h-8 w-44 shrink-0 items-center rounded-lg text-[13px] transition-colors",
                  current
                    ? "bg-background font-medium shadow-xs ring-1 ring-border/70 dark:bg-input/50"
                    : "bg-foreground/4 text-muted-foreground hover:bg-foreground/7 hover:text-foreground"
                )}
              >
                <button
                  type="button"
                  aria-current={current ? "page" : undefined}
                  onClick={() => select(name)}
                  className="flex h-full min-w-0 flex-1 items-center gap-2 rounded-[inherit] px-2.5 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon aria-hidden className="size-3.5 shrink-0" />
                  <span className="truncate">{name}</span>
                </button>
                {name !== log && (
                  <button
                    type="button"
                    aria-label={`Close ${name}`}
                    onClick={() => close(name)}
                    className="mr-1.5 flex size-5 shrink-0 items-center justify-center rounded-md outline-none hover:bg-foreground/8 focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X aria-hidden className="size-3" />
                  </button>
                )}
              </div>
            )
          })}
        </nav>
      }
      sidebar={
        <AppSidebar
          workspace={{ name: "Tidewater Goods", mark: <Store />, tint: "bg-teal-700" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Ana Beck", detail: "Administrator" }}
        />
      }
      title={<Breadcrumb items={tab === log ? ["System", log] : ["System", log, tab]} />}
      actions={<ThemeToggle />}
    >
      {active !== "Audit log" && (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<History />}
            title={`${active} goes here`}
            description="This screen shows the audit log. Put your own page behind this link."
            action={<SwankButton onClick={() => setActive("Audit log")}>Back to the log</SwankButton>}
          />
        </div>
      )}
      <div className={cn("mx-auto max-w-6xl p-4 sm:p-6", active !== "Audit log" && "hidden")}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-[22px] leading-7 font-medium tracking-[-0.03em]">{tab}</h1>
            <p className="mt-0.5 text-[13px] text-muted-foreground">
              {tab === log ? "Who changed what in the shop. The latest change is on top." : "The full story of this one."}
            </p>
          </div>
          <SwankButton onClick={() => downloadCsv(picked.length ? picked : rows)}>
            <Download />
            {picked.length ? `Download ${picked.length}` : <span>Download<span className="max-sm:sr-only"> CSV</span></span>}
          </SwankButton>
        </div>
        <div className="my-4 flex flex-wrap items-center gap-2">
          <div className="flex gap-2 max-sm:-mx-4 max-sm:overflow-x-auto max-sm:px-4 max-sm:py-px max-sm:[scrollbar-width:none]">
          <MenuSelect
            label="Kind"
            icon={<Activity className="text-muted-foreground" />}
            options={types}
            value={type}
            onValueChange={filter(setType)}
          />
          <MenuSelect
            label="Person"
            icon={<UserRound className="text-muted-foreground" />}
            options={authors}
            value={author}
            onValueChange={filter(setAuthor)}
          />
          <MenuSelect
            label="Time"
            icon={<History className="text-muted-foreground" />}
            options={Object.keys(spans) as Span[]}
            value={span}
            onValueChange={filter(setSpan)}
          />
          </div>
          <label className="flex h-8 w-full items-center gap-2 rounded-lg bg-background px-2.5 shadow-xs ring-1 ring-border ring-inset focus-within:ring-2 focus-within:ring-ring focus-within:ring-inset sm:ml-auto sm:w-64 dark:bg-input/30">
            <Search aria-hidden className="size-3.5 text-muted-foreground" />
            <input
              ref={search}
              type="search"
              aria-label="Search activity"
              placeholder="Find an item or person"
              value={query}
              onChange={(event) => filter(setQuery)(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground"
            />
            <kbd
              aria-hidden
              className="flex size-5 items-center justify-center rounded-[min(5px,var(--radius,5px))] bg-muted font-sans text-[11px] text-muted-foreground max-sm:hidden"
            >
              /
            </kbd>
          </label>
        </div>
        <DataTable
          key={tab}
          label={tab}
          noun="changes"
          rows={rows}
          columns={columns(open)}
          getRowId={(e) => e.id}
          getRowLabel={(e) => e.subject}
          selected={selected}
          onSelectedChange={setSelected}
        />
      </div>
    </AppShell>
  )
}
