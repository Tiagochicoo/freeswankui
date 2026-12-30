"use client"

import * as React from "react"
import { Building2, ChartCandlestick, ListFilter, type LucideIcon, NotebookPen, Ship, Star, Sun, Trash2, Wheat, Wrench } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankButton } from "@/components/swank/button"
import { EmptyState } from "@/components/swank/empty-state"
import { LineChart } from "@/components/swank/line-chart"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

type Company = {
  symbol: string
  about: string
  icon: LucideIcon
  tint: string
  /** Last price and the change today, in percent. */
  price: number
  today: number
  /** The price at the start of each longer range. */
  from: Record<"1M" | "6M" | "1Y" | "5Y", number>
  facts: [string, string][]
  /** Millions of dollars, one per quarter. */
  revenue: number[]
  costs: number[]
  tax: number
  news: [string, string][]
  notes: string[]
}
const companies: Record<string, Company> = {
  "Skua Shipping": {
    symbol: "SKUA",
    about: "Container ships and ports",
    icon: Ship,
    tint: "bg-blue-600",
    price: 91.38,
    today: 2.4,
    from: { "1M": 86.1, "6M": 79.4, "1Y": 72.25, "5Y": 41.6 },
    facts: [
      ["Market value", "$14.2B"],
      ["Price to earnings", "11.7"],
      ["Dividend", "2.1%"],
      ["Average volume", "3.1M"],
      ["Debt to equity", "0.42"],
    ],
    revenue: [1204, 1251, 1298, 1377],
    costs: [842, 861, 880, 912],
    tax: 0.25,
    news: [
      ["Skua Shipping adds two routes for spring", "Trade Weekly, 2 h ago"],
      ["Port fees drop for the first time in three years", "Coast Daily, yesterday"],
      ["Fourth quarter beats the company's own forecast", "Market Desk, Monday"],
    ],
    notes: ["New routes open in March. Check fuel costs before then.", "Margin has grown four quarters in a row."],
  },
  "Cedar Foods": {
    symbol: "CDRF",
    about: "Bread, pasta and pantry goods",
    icon: Wheat,
    tint: "bg-amber-600",
    price: 38.64,
    today: -0.8,
    from: { "1M": 40.2, "6M": 42.75, "1Y": 39.9, "5Y": 31.1 },
    facts: [
      ["Market value", "$5.9B"],
      ["Price to earnings", "19.8"],
      ["Dividend", "3.4%"],
      ["Average volume", "1.2M"],
      ["Debt to equity", "0.71"],
    ],
    revenue: [812, 798, 821, 865],
    costs: [701, 704, 722, 749],
    tax: 0.23,
    news: [
      ["Wheat prices ease after a good harvest", "Farm Report, 5 h ago"],
      ["Cedar Foods closes one of its oldest plants", "Market Desk, Tuesday"],
    ],
    notes: ["Costs rise faster than sales. Wait for the February call."],
  },
  "Lantern Power": {
    symbol: "LNTP",
    about: "Solar fields and storage",
    icon: Sun,
    tint: "bg-orange-600",
    price: 126.05,
    today: 1.1,
    from: { "1M": 119.3, "6M": 98.8, "1Y": 104.2, "5Y": 58.4 },
    facts: [
      ["Market value", "$22.8B"],
      ["Price to earnings", "31.2"],
      ["Dividend", "None"],
      ["Average volume", "4.6M"],
      ["Debt to equity", "1.08"],
    ],
    revenue: [931, 1088, 1196, 1042],
    costs: [764, 812, 858, 829],
    tax: 0.21,
    news: [
      ["Lantern Power wins a storage contract in Nevada", "Grid Notes, 1 h ago"],
      ["New rules speed up permits for solar fields", "Policy Brief, yesterday"],
    ],
    notes: ["Summer quarters are always the strongest. Compare with last year, not last quarter."],
  },
  "Oakridge Tools": {
    symbol: "OAKR",
    about: "Hand tools and workshop gear",
    icon: Wrench,
    tint: "bg-emerald-700",
    price: 54.17,
    today: 0.3,
    from: { "1M": 53.6, "6M": 51.2, "1Y": 47.95, "5Y": 44.3 },
    facts: [
      ["Market value", "$3.4B"],
      ["Price to earnings", "15.1"],
      ["Dividend", "2.7%"],
      ["Average volume", "640K"],
      ["Debt to equity", "0.29"],
    ],
    revenue: [402, 431, 426, 498],
    costs: [331, 349, 347, 391],
    tax: 0.24,
    news: [
      ["Oakridge Tools sells its garden brand", "Market Desk, today"],
      ["Home repair spending holds up over winter", "Trade Weekly, Monday"],
    ],
    notes: [],
  },
}
const spans = ["1D", "1M", "6M", "1Y", "5Y"] as const
type Span = (typeof spans)[number]
const counts = { "1D": 27, "1M": 22, "6M": 27, "1Y": 53, "5Y": 61 }
const today = new Date(2026, 11, 30)

/** When each point was, from the oldest to now. */
const moments = (span: Span) =>
  Array.from({ length: counts[span] }, (_, i) => {
    const back = counts[span] - 1 - i
    if (span === "1D") {
      const minutes = 16 * 60 - back * 15
      return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`
    }
    if (span === "5Y") return new Date(2026, 11 - back, 1).toLocaleDateString("en-US", { month: "short", year: "numeric" })
    const days = span === "1M" ? back + Math.floor((back + 2) / 5) * 2 : back * 7
    return new Date(2026, today.getMonth(), today.getDate() - days).toLocaleDateString("en-US", { month: "short", day: "numeric" })
  })
/** A believable walk that starts and ends at the right price. */
const prices = (company: Company, span: Span) => {
  const start = span === "1D" ? company.price / (1 + company.today / 100) : company.from[span]
  const count = counts[span]
  const swing = company.price * { "1D": 0.004, "1M": 0.013, "6M": 0.025, "1Y": 0.03, "5Y": 0.06 }[span]
  const seed = company.symbol.charCodeAt(0) + company.symbol.charCodeAt(1) + count
  let drift = 0
  const steps = Array.from({ length: count }, (_, i) => {
    const noise = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453
    return (drift = drift * 0.82 + (noise - Math.floor(noise) - 0.5) * swing)
  })
  return steps.map((step, i) => {
    const along = i / (count - 1)
    // The walk fades out at both ends.
    return Number(
      (
        start +
        (company.price - start) * along +
        (step * 2 + Math.sin(i * 0.35 + seed) * swing * 0.7) * Math.min(1, i / 3, (count - 1 - i) / 3)
      ).toFixed(2)
    )
  })
}
const signed = (value: number, digits = 1) => `${value >= 0 ? "+" : "−"}${Math.abs(value).toFixed(digits)}`
const dollars = (value: number) => `$${value.toFixed(2)}`
const rise = (up: boolean) => (up ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400")

export function StockResearch() {
  const [active, setActive] = React.useState("Skua Shipping")
  const [span, setSpan] = React.useState<Span>("1Y")
  const [notes, setNotes] = React.useState(() => Object.fromEntries(Object.entries(companies).map(([name, company]) => [name, company.notes])))
  const [watching, setWatching] = React.useState(Object.keys(companies))
  const name = active in companies ? active : undefined
  const company = companies[name ?? "Skua Shipping"]
  const Mark = company.icon
  const { values, labels } = React.useMemo(() => ({ values: prices(company, span), labels: moments(span) }), [company, span])
  const change = values.at(-1)! - values[0]
  const year = prices(company, "1Y")
  const facts = [
    ...company.facts.slice(0, 3),
    ["52-week range", `$${Math.floor(Math.min(...year))} to $${Math.ceil(Math.max(...year))}`],
    ...company.facts.slice(3),
  ]
  const watched = watching.includes(active)
  const written = notes[active] ?? []
  const profit = company.revenue.map((value, i) => value - company.costs[i])
  const quarters: [string, number[]][] = [
    ["Revenue", company.revenue],
    ["Costs", company.costs],
    ["Operating profit", profit],
    ["Net profit", profit.map((value) => Math.round(value * (1 - company.tax)))],
  ]
  const sections: NavSection[] = [
    {
      items: [
        { label: "Screens", icon: ListFilter },
        { label: "Companies", icon: Building2 },
        { label: "Notes", icon: NotebookPen, badge: Object.values(notes).flat().length },
      ],
    },
    {
      label: "Watching",
      items: Object.keys(companies)
        .filter((item) => watching.includes(item) || item === active)
        .map((label) => ({ label, badge: `${signed(companies[label].today)}%` })),
    },
  ]
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Ledgerwise", mark: <ChartCandlestick /> }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Tom Reed", detail: "Analyst" }}
        />
      }
      title={<Breadcrumb items={name ? ["Companies", name] : [active]} />}
      actions={
        <>
          {name && (
            <SwankButton
              size="sm"
              aria-pressed={watched}
              onClick={() => setWatching(watched ? watching.filter((item) => item !== name) : [...watching, name])}
            >
              <Star className={watched ? "fill-amber-400 stroke-amber-500" : ""} />
              {watched ? "Watching" : "Watch"}
            </SwankButton>
          )}
          <ThemeToggle />
        </>
      }
      asideLabel="Your notes"
      aside={
        name && (
          <div className="flex h-full flex-col text-[13px]">
            <h2 className="flex h-13 shrink-0 items-center gap-1.5 border-b border-border/70 px-4 font-medium">
              Your notes <span className="font-normal text-muted-foreground tabular-nums">{written.length || ""}</span>
            </h2>
            <ul className="flex-1 space-y-2 overflow-y-auto p-3">
              {written.map((note, i) => (
                <li key={i} className="group relative rounded-xl bg-amber-500/10 p-3 pr-9 leading-5">
                  {note}
                  <SwankButton
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Delete note: ${note}`}
                    onClick={() => setNotes({ ...notes, [name]: written.filter((_, other) => other !== i) })}
                    className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
                  >
                    <Trash2 />
                  </SwankButton>
                </li>
              ))}
              {!written.length && <li className="px-4 py-10 text-center text-muted-foreground">Nothing written about {name} yet.</li>}
            </ul>
            <div className="p-3">
              <PromptComposer placeholder="Add a note" onSend={(text) => setNotes({ ...notes, [name]: [...written, text] })} />
            </div>
          </div>
        )
      }
    >
      {name ? (
        <div className="mx-auto max-w-4xl space-y-4 p-4 sm:p-6">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className={cn(
                "flex size-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-b from-white/20 to-white/0 text-white shadow-[0_1px_2px_rgb(0_0_0/0.2)]",
                company.tint
              )}
            >
              <Mark className="size-5.5" />
            </span>
            <div className="min-w-0">
              <h1 className="text-xl leading-6 font-semibold tracking-[-0.02em]">{name}</h1>
              <p className="mt-0.5 truncate text-[13px] text-muted-foreground">
                <span className="font-medium text-foreground">{company.symbol}</span> · {company.about}
              </p>
            </div>
          </div>
          <Panel>
            <div className="flex flex-wrap items-start justify-between gap-3 p-4">
              <div>
                <p className="text-3xl leading-9 font-semibold tracking-[-0.03em] tabular-nums">{dollars(company.price)}</p>
                <p className={cn("text-[13px] font-medium tabular-nums", rise(change >= 0))}>
                  {signed(change, 2)} ({signed((change / values[0]) * 100)}%){" "}
                  <span className="font-normal text-muted-foreground">
                    {{ "1D": "today", "1M": "in a month", "6M": "in six months", "1Y": "in a year", "5Y": "in five years" }[span]}
                  </span>
                </p>
              </div>
              <SegmentedControl
                label="Range"
                className="max-sm:w-full max-sm:[&>label]:flex-1"
                options={[...spans]}
                value={span}
                onValueChange={setSpan}
              />
            </div>
            <div className="px-4 pb-4">
              <LineChart
                title={`${name} share price`}
                curve="straight"
                fit
                height={256}
                labels={labels}
                format={dollars}
                formatTick={(value) => (value % 1 ? dollars(value) : `$${value}`)}
                series={[{ label: "Price", values, color: change >= 0 ? "var(--color-emerald-500)" : "var(--color-red-500)" }]}
              />
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-b-2xl border-t border-border/70 bg-border/70 sm:grid-cols-3">
              {facts.map(([label, value]) => (
                <div key={label} className="bg-card px-4 py-3">
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 text-sm font-semibold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </Panel>
          <Panel className="overflow-hidden">
            <PanelHeader title="Results by quarter" description="2026, in millions of dollars" />
            <table className="w-full text-right text-[13px] tabular-nums">
              <thead>
                <tr className="border-y border-border/70 bg-muted/40 text-xs text-muted-foreground">
                  <th className="py-2 pl-4 text-left font-medium">
                    <span className="sr-only">Line</span>
                  </th>
                  {["Q1", "Q2", "Q3", "Q4"].map((q) => (
                    <th key={q} scope="col" className="px-1.5 py-2 font-medium max-sm:nth-5:pr-4 sm:px-4">
                      {q}
                    </th>
                  ))}
                  <th scope="col" className="py-2 pr-4 font-medium max-sm:hidden">
                    Since Q1
                  </th>
                </tr>
              </thead>
              <tbody>
                {quarters.map(([label, cells], row) => {
                  const grown = (cells[3] / cells[0] - 1) * 100
                  return (
                    <tr key={label} className={cn("border-b border-border/70 last:border-0", row > 1 && "font-medium")}>
                      <th scope="row" className="py-2.5 pl-4 text-left font-medium">
                        {label}
                      </th>
                      {cells.map((cell, i) => (
                        <td key={i} className={cn("px-1.5 py-2.5 max-sm:nth-5:pr-4 sm:px-4", i < 3 && "font-normal text-muted-foreground")}>
                          {cell.toLocaleString("en-US")}
                        </td>
                      ))}
                      <td className={cn("py-2.5 pr-4 font-medium max-sm:hidden", rise(row === 1 ? grown <= 0 : grown >= 0))}>{signed(grown)}%</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </Panel>
          <Panel>
            <PanelHeader title="In the news" />
            <ul className="divide-y divide-border/70 border-t border-border/70 text-[13px]">
              {company.news.map(([title, from]) => (
                <li key={title} className="px-4 py-3">
                  <p className="font-medium">{title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{from}</p>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      ) : active === "Notes" ? (
        <div className="mx-auto max-w-2xl space-y-6 p-4 sm:p-6">
          {Object.entries(notes)
            .filter(([, list]) => list.length)
            .map(([title, list]) => (
              <section key={title} className="text-[13px]">
                <SwankButton variant="ghost" size="sm" className="mb-1.5 -ml-2" onClick={() => setActive(title)}>
                  {title}
                </SwankButton>
                <ul className="space-y-2">
                  {list.map((note, i) => (
                    <li key={i} className="rounded-xl bg-amber-500/10 p-3 leading-5">
                      {note}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
        </div>
      ) : active === "Companies" ? (
        <div className="mx-auto max-w-2xl p-4 sm:p-6">
          <h1 className="mb-3 text-xl font-semibold tracking-[-0.02em]">Companies</h1>
          <Panel>
            <ul className="divide-y divide-border/70">
              {Object.entries(companies).map(([title, item]) => (
                <li key={title}>
                  <button
                    type="button"
                    onClick={() => setActive(title)}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left text-[13px] outline-none first:rounded-t-2xl hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                  >
                    <span aria-hidden className={cn("flex size-8 items-center justify-center rounded-[10px] text-white [&_svg]:size-4", item.tint)}>
                      <item.icon />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{title}</span>
                      <span className="block truncate text-xs text-muted-foreground">{item.about}</span>
                    </span>
                    <span className="text-right tabular-nums">
                      <span className="block font-medium">{dollars(item.price)}</span>
                      <span className={cn("block text-xs", rise(item.today >= 0))}>{signed(item.today)}%</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      ) : (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<ListFilter />}
            title="No screens saved"
            description="A screen lists every company that fits your rules, such as a low debt or a rising dividend."
            action={
              <SwankButton size="sm" onClick={() => setActive("Companies")}>
                See companies
              </SwankButton>
            }
          />
        </div>
      )}
    </AppShell>
  )
}
