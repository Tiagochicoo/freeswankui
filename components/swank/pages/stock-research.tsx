"use client"

import * as React from "react"
import { Building2, ChartCandlestick, ListFilter, NotebookPen, Ship, Star } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankButton } from "@/components/swank/button"
import { LineChart } from "@/components/swank/line-chart"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

const sections: NavSection[] = [
  {
    items: [
      { label: "Watchlist", icon: Star },
      { label: "Companies", icon: Building2 },
      { label: "Screens", icon: ListFilter },
      { label: "Notes", icon: NotebookPen, badge: 7 },
    ],
  },
  {
    label: "Watching",
    items: [
      { label: "Skua Shipping", badge: "+2.4%" },
      { label: "Cedar Foods", badge: "-0.8%" },
      { label: "Lantern Power", badge: "+1.1%" },
      { label: "Oakridge Tools", badge: "+0.3%" },
    ],
  },
]
const spans = { "1D": 24, "1M": 30, "6M": 26, "1Y": 52, "5Y": 60 }
const price = (span: keyof typeof spans) =>
  Array.from({ length: spans[span] }, (_, i) =>
    Number(
      (
        74 +
        (i / spans[span]) * (span === "1D" ? 2 : span === "5Y" ? 36 : 14) -
        (span === "5Y" ? 22 : 0) +
        Math.sin(i * 0.9) * 1.6 +
        Math.sin(i * 0.23) * 3
      ).toFixed(2)
    )
  )
const facts = [
  ["Market value", "$14.2B"],
  ["Price to earnings", "18.4"],
  ["Dividend", "2.1%"],
  ["52-week range", "$68 to $94"],
  ["Average volume", "3.1M"],
  ["Debt to equity", "0.42"],
]
const quarters = [
  ["Revenue", "1,204", "1,251", "1,298", "1,377"],
  ["Costs", "842", "861", "880", "912"],
  ["Operating profit", "362", "390", "418", "465"],
  ["Net profit", "271", "288", "309", "351"],
]

export function StockResearch() {
  const [active, setActive] = React.useState("Skua Shipping")
  const [span, setSpan] = React.useState<keyof typeof spans>("1Y")
  const [notes, setNotes] = React.useState(["New routes open in March. Check fuel costs before then."])
  const [watching, setWatching] = React.useState(true)
  const values = price(span)
  const change = ((values.at(-1)! / values[0] - 1) * 100).toFixed(1)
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
      title={<Breadcrumb items={["Companies", "Skua Shipping"]} />}
      actions={
        <>
          <SwankButton size="sm" aria-pressed={watching} onClick={() => setWatching(!watching)}>
            <Star className={watching ? "fill-amber-400 stroke-amber-500" : ""} />
            {watching ? "Watching" : "Watch"}
          </SwankButton>
          <ThemeToggle />
        </>
      }
      aside={
        <div className="flex h-full flex-col text-[13px]">
          <h2 className="flex h-13 items-center border-b border-border/70 px-4 font-medium">Your notes</h2>
          <ul className="flex-1 space-y-3 overflow-y-auto p-4">
            {notes.map((note, i) => (
              <li key={i} className="rounded-xl bg-amber-500/10 p-3 leading-5">
                {note}
              </li>
            ))}
          </ul>
          <div className="p-3">
            <PromptComposer placeholder="Add a note" onSend={(text) => setNotes([...notes, text])} />
          </div>
        </div>
      }
    >
      <div className="mx-auto max-w-4xl space-y-4 p-4 sm:p-6">
        <div className="flex items-center gap-4">
          <span aria-hidden className="flex size-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <Ship className="size-6" />
          </span>
          <div>
            <h1 className="text-xl font-semibold tracking-[-0.02em]">Skua Shipping</h1>
            <p className="text-[13px] text-muted-foreground">HBL, shipping and ports</p>
          </div>
        </div>
        <Panel>
          <div className="flex flex-wrap items-start justify-between gap-3 p-4">
            <div>
              <p className="text-3xl font-semibold tracking-[-0.03em] tabular-nums">${values.at(-1)}</p>
              <p
                className={cn(
                  "text-[13px] font-medium tabular-nums",
                  Number(change) >= 0 ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"
                )}
              >
                {Number(change) >= 0 ? "+" : ""}
                {change}% <span className="font-normal text-muted-foreground">in this range</span>
              </p>
            </div>
            <SegmentedControl label="Range" options={["1D", "1M", "6M", "1Y", "5Y"]} value={span} onValueChange={setSpan} />
          </div>
          <div className="px-4 pb-4">
            <LineChart
              title="Share price"
              curve="straight"
              labels={values.map((_, i) => `Point ${i + 1}`)}
              format={(value) => `$${value.toFixed(0)}`}
              series={[{ label: "Price", values, color: "var(--color-emerald-500)" }]}
            />
          </div>
        </Panel>
        <Panel>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border/60 sm:grid-cols-3">
            {facts.map(([label, value]) => (
              <div key={label} className="bg-card p-4">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-0.5 font-semibold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
        <Panel>
          <PanelHeader title="Results by quarter" description="Millions of dollars" />
          <div className="overflow-x-auto">
            <table className="w-full text-right text-[13px] tabular-nums">
              <thead>
                <tr className="border-y border-border/70 bg-muted/40 text-xs text-muted-foreground">
                  <th className="px-4 py-2 text-left font-medium">Line</th>
                  {["Q1", "Q2", "Q3", "Q4"].map((q) => (
                    <th key={q} className="px-4 py-2 font-medium">
                      {q} 2026
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {quarters.map(([label, ...cells]) => (
                  <tr key={label} className="border-b border-border/70 last:border-0">
                    <th scope="row" className="px-4 py-2.5 text-left font-medium">
                      {label}
                    </th>
                    {cells.map((cell, i) => (
                      <td key={i} className="px-4 py-2.5">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel>
          <PanelHeader title="In the news" />
          <ul className="divide-y divide-border/70 border-t border-border/70 text-[13px]">
            {[
              ["Skua Shipping adds two routes for spring", "Trade Weekly, 2 h ago"],
              ["Port fees drop for the first time in three years", "Coast Daily, yesterday"],
              ["Fourth quarter beats the company's own forecast", "Market Desk, Monday"],
            ].map(([title, from]) => (
              <li key={title} className="px-4 py-3">
                <p className="font-medium">{title}</p>
                <p className="text-xs text-muted-foreground">{from}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </AppShell>
  )
}
