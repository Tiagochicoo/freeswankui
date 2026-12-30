"use client"

import * as React from "react"
import { ChartColumn, CircleDollarSign, Contact, Droplets, House, Phone, Plus, X } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"
import { SwankButton } from "@/components/swank/button"
import { DataTable } from "@/components/swank/data-table"
import { Badge } from "@/components/swank/badge"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

type Deal = {
  id: string
  name: string
  company: string
  value: number
  stage: "Qualified" | "Demo" | "Proposal" | "Won"
  owner: string
  close: string
  chance: number
}
const stages = ["Qualified", "Demo", "Proposal", "Won"] as const
const tone = { Qualified: "blue", Demo: "violet", Proposal: "amber", Won: "green" } as const
const first: Deal[] = [
  ["Oven upgrade", "Northfield Mill", 42000, "Proposal", "Ana Beck", "Jan 12", 70],
  ["Studio seats", "Studio Beck", 18500, "Demo", "Idris Kaplan", "Jan 20", 45],
  ["Yearly plan", "Lantern Labs", 64000, "Qualified", "Mina Okoye", "Feb 4", 25],
  ["Two new sites", "Cedar Works", 31000, "Won", "Ana Beck", "Dec 22", 100],
  ["Fleet tracking", "Fox Freight", 88000, "Demo", "Idris Kaplan", "Feb 18", 40],
  ["Pilot program", "Tanabe Ceramics", 9600, "Proposal", "Mina Okoye", "Jan 8", 80],
  ["Data import", "Bergline", 12400, "Qualified", "Ana Beck", "Jan 30", 20],
  ["Support add-on", "Snowdrop Inn", 7200, "Won", "Idris Kaplan", "Dec 19", 100],
].map(([name, company, value, stage, owner, close, chance], i) => ({ id: String(i), name, company, value, stage, owner, close, chance }) as Deal)
const money = (value: number) => `$${value.toLocaleString("en-US")}`

export function SalesPipeline() {
  const [deals, setDeals] = React.useState(first)
  const [stage, setStage] = React.useState<"All" | Deal["stage"]>("All")
  const [picked, setPicked] = React.useState<string | undefined>("0")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const deal = deals.find((item) => item.id === picked)
  const move = (next: Deal["stage"]) =>
    setDeals(deals.map((item) => (item.id === picked ? { ...item, stage: next, chance: next === "Won" ? 100 : item.chance } : item)))
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Pondskipper", mark: <Droplets />, tint: "bg-sky-600" }}
          active="Deals"
          sections={[
            {
              items: [
                { label: "Home", icon: House },
                { label: "Deals", icon: CircleDollarSign, badge: deals.length },
                { label: "Contacts", icon: Contact },
                { label: "Calls", icon: Phone },
                { label: "Reports", icon: ChartColumn },
              ],
            },
          ]}
          user={{ name: "Ana Beck", detail: "Sales" }}
        />
      }
      title={<Breadcrumb items={["Pondskipper", "Deals"]} />}
      actions={
        <>
          <SwankButton size="sm" variant="primary">
            <Plus />
            New deal
          </SwankButton>
          <ThemeToggle />
        </>
      }
      aside={
        deal && (
          <div className="flex h-full flex-col text-[13px]">
            <div className="flex h-13 shrink-0 items-center justify-between border-b border-border/70 pr-2 pl-5">
              <h2 className="font-medium">{deal.name}</h2>
              <SwankButton variant="ghost" size="icon-sm" aria-label="Close deal" onClick={() => setPicked(undefined)}>
                <X />
              </SwankButton>
            </div>
            <div className="space-y-5 overflow-y-auto p-5">
              <div>
                <p className="text-2xl font-semibold tracking-[-0.02em] tabular-nums">{money(deal.value)}</p>
                <p className="text-muted-foreground">{deal.company}</p>
              </div>
              <div>
                <h3 className="mb-2 font-medium">Stage</h3>
                <div role="group" aria-label="Stage" className="flex gap-1">
                  {stages.map((name, i) => (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={deal.stage === name}
                      title={name}
                      onClick={() => move(name)}
                      className="group flex-1 outline-none"
                    >
                      <span
                        className={cn(
                          "block h-1.5 rounded-full group-focus-visible:ring-2 group-focus-visible:ring-ring",
                          i <= stages.indexOf(deal.stage) ? "bg-blue-600 dark:bg-blue-500" : "bg-foreground/12"
                        )}
                      />
                      <span className={cn("mt-1.5 block truncate text-[11px]", deal.stage === name ? "font-medium" : "text-muted-foreground")}>
                        {name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <dl className="space-y-2.5">
                {[
                  ["Owner", deal.owner],
                  ["Expected close", deal.close],
                  ["Chance", `${deal.chance}%`],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <h3 className="mb-3 font-medium">Activity</h3>
                <ol className="space-y-4">
                  {[
                    ["Call logged", "They want delivery before spring.", "Today"],
                    ["Email opened", "Pricing for two sites", "Yesterday"],
                    ["Deal created", "Came in from the website", "Dec 14"],
                  ].map(([title, text, when], i, all) => (
                    <li key={title} className="relative flex gap-3">
                      {i < all.length - 1 && <span aria-hidden className="absolute top-4 -bottom-3 left-[3.5px] w-px bg-border" />}
                      <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-foreground/30" />
                      <div className="min-w-0 flex-1">
                        <p className="flex justify-between font-medium">
                          {title}
                          <span className="font-normal text-muted-foreground">{when}</span>
                        </p>
                        <p className="text-muted-foreground">{text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )
      }
    >
      <div className="space-y-4 p-4 sm:p-6">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stages.map((name) => {
            const list = deals.filter((item) => item.stage === name)
            return (
              <button
                key={name}
                type="button"
                aria-pressed={stage === name}
                onClick={() => setStage(stage === name ? "All" : name)}
                className="rounded-2xl bg-card p-4 text-left text-[13px] shadow-xs ring-1 ring-border/70 outline-none hover:ring-border focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-foreground/60"
              >
                <span className="flex justify-between text-muted-foreground">
                  {name}
                  <span className="tabular-nums">{list.length}</span>
                </span>
                <span className="mt-1 block text-lg font-semibold tracking-[-0.01em] tabular-nums">
                  {money(list.reduce((sum, item) => sum + item.value, 0))}
                </span>
              </button>
            )
          })}
        </div>
        <DataTable
          label="Deals"
          noun="deals"
          rows={deals.filter((item) => stage === "All" || item.stage === stage)}
          getRowId={(row) => row.id}
          getRowLabel={(row) => row.name}
          selected={selected}
          onSelectedChange={setSelected}
          columns={[
            {
              id: "name",
              header: "Deal",
              sortValue: (row) => row.name,
              cell: (row) => (
                <button
                  type="button"
                  onClick={() => setPicked(row.id)}
                  className="rounded font-medium underline-offset-3 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {row.name}
                </button>
              ),
            },
            { id: "company", header: "Company", sortValue: (row) => row.company, cell: (row) => row.company },
            {
              id: "stage",
              header: "Stage",
              cell: (row) => (
                <Badge appearance="outline" tone={tone[row.stage]}>
                  {row.stage}
                </Badge>
              ),
            },
            { id: "value", header: "Value", align: "end", sortValue: (row) => row.value, cell: (row) => money(row.value) },
            { id: "chance", header: "Chance", align: "end", sortValue: (row) => row.chance, cell: (row) => `${row.chance}%` },
            { id: "close", header: "Close", cell: (row) => <span className="text-muted-foreground">{row.close}</span> },
          ]}
        />
      </div>
    </AppShell>
  )
}
