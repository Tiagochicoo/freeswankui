"use client"

import * as React from "react"
import {
  ArrowLeftRight, BookOpen, Calendar, ChartColumn, Croissant, FileText, House, Inbox, ListChecks, Plus, Receipt, Settings, Users,
} from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { AvatarStack } from "@/components/swank/avatar"
import { BarChart } from "@/components/swank/bar-chart"
import { SwankButton } from "@/components/swank/button"
import { ChatMessage } from "@/components/swank/chat-message"
import { MenuSelect } from "@/components/swank/menu-select"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { StatCard, StatGroup } from "@/components/swank/stat-card"
import { StatusPill } from "@/components/swank/status-pill"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { TickProgress } from "@/components/swank/tick-progress"

const sections: NavSection[] = [
  { label: "Books", items: [{ label: "Overview", icon: House }, { label: "Inbox", icon: Inbox, badge: 4 }, { label: "Transactions", icon: ArrowLeftRight }, { label: "Receipts", icon: Receipt }] },
  { label: "Reporting", items: [{ label: "Month close", icon: ListChecks }, { label: "Reports", icon: ChartColumn, items: [{ label: "Profit and loss" }, { label: "Balance sheet" }, { label: "Cash flow" }] }, { label: "Journal", icon: BookOpen }, { label: "Invoices", icon: FileText }] },
  { label: "Workspace", items: [{ label: "Team", icon: Users }, { label: "Settings", icon: Settings }] },
]

const months = [
  { label: "Jan", primary: 61200, secondary: 48900 }, { label: "Feb", primary: 58400, secondary: 50100 },
  { label: "Mar", primary: 66900, secondary: 52300 }, { label: "Apr", primary: 71500, secondary: 55800 },
  { label: "May", primary: 69800, secondary: 57200 }, { label: "Jun", primary: 77300, secondary: 58600 },
  { label: "Jul", primary: 82100, secondary: 63400 }, { label: "Aug", primary: 79600, secondary: 64900 },
  { label: "Sep", primary: 74200, secondary: 60700 }, { label: "Oct", primary: 80900, secondary: 62100 },
  { label: "Nov", primary: 85400, secondary: 66300 }, { label: "Dec", primary: 94750, secondary: 70120 },
]

const transactions = [
  { name: "Card sales", detail: "Dec 28, Shop", amount: 5318.4, review: false },
  { name: "Northfield Mill", detail: "Dec 27, Ingredients", amount: -1846.2, review: false },
  { name: "Oven repair", detail: "Dec 26, Equipment", amount: -640, review: true },
  { name: "Catering deposit", detail: "Dec 24, Events", amount: 2200, review: false },
  { name: "City Power", detail: "Dec 23, Utilities", amount: -418.75, review: true },
]

const tasks = [
  { label: "Main account", state: "Matched", tone: "success" },
  { label: "Business card", state: "$640 open", tone: "warning" },
  { label: "Payroll", state: "Matched", tone: "success" },
  { label: "Sales tax", state: "Not started", tone: "neutral" },
] as const

const ranges = ["3M", "6M", "1Y"] as const
const periods = ["December 2026", "November 2026", "October 2026"] as const
const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" })
const short = (value: number) => (value ? `$${(value / 1000).toFixed(value % 1000 ? 1 : 0)}k` : "$0")

export function FinanceOverview() {
  const [active, setActive] = React.useState("Overview")
  const [range, setRange] = React.useState<(typeof ranges)[number]>("1Y")
  const [period, setPeriod] = React.useState<(typeof periods)[number]>(periods[0])
  const [filter, setFilter] = React.useState<"All" | "To review">("All")

  const end = months.length - periods.indexOf(period)
  const current = months[end - 1]
  const previous = months[end - 2]
  const data = months.slice(Math.max(0, end - { "3M": 3, "6M": 6, "1Y": 12 }[range]), end)
  const net = data.reduce((sum, d) => sum + d.primary - (d.secondary ?? 0), 0)
  const change = (now: number, before: number) => Number(((now / before - 1) * 100).toFixed(1))
  const cash = (count: number) => months.slice(0, count).reduce((sum, d) => sum + d.primary - d.secondary, 42000)
  const rows = transactions.filter((t) => filter === "All" || t.review)

  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Harbor Bakery", mark: <Croissant />, plan: "Free" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Ines Duarte", detail: "Owner" }}
        />
      }
      title={<Breadcrumb items={["Harbor Bakery", "Overview"]} />}
      actions={
        <>
          <AvatarStack names={["Ines Duarte", "Marco Silva", "Priya Nair", "Tom Reed"]} max={2} className="mr-1 max-sm:hidden" />
          <SwankButton size="sm"><Plus />New entry</SwankButton>
          <ThemeToggle />
        </>
      }
      aside={<Assistant />}
    >
      <div className="mx-auto max-w-5xl space-y-4 p-4 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold tracking-[-0.02em]">Good morning, Ines</h1>
            <p className="mt-0.5 text-[13px] text-muted-foreground">Two transactions need a look before you close the month.</p>
          </div>
          <MenuSelect label="Period" icon={<Calendar className="text-muted-foreground" />} options={periods} value={period} onValueChange={setPeriod} align="end" />
        </div>

        <StatGroup>
          <StatCard label="Cash on hand" value={money(cash(end))} change={change(cash(end), cash(end - 1))} comparison={`vs. ${previous.label}`} trend={months.slice(0, end).map((_, i) => cash(i + 1))} />
          <StatCard label="Money in" value={money(current.primary)} change={change(current.primary, previous.primary)} comparison={`vs. ${previous.label}`} trend={months.slice(0, end).map((d) => d.primary)} />
          <StatCard label="Money out" value={money(current.secondary)} change={change(current.secondary, previous.secondary)} comparison={`vs. ${previous.label}`} trend={months.slice(0, end).map((d) => d.secondary)} invert />
        </StatGroup>

        <Panel>
          <PanelHeader title="Cash flow" description="Money in and out, by month" action={<SegmentedControl label="Range" options={ranges} value={range} onValueChange={setRange} />} />
          <div className="px-4 pb-4">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
              <p className="text-2xl font-semibold tracking-[-0.02em] tabular-nums">
                +{money(net)} <span className="text-[13px] font-normal tracking-normal text-muted-foreground">net over {data.length} months</span>
              </p>
              <div aria-hidden className="flex gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-blue-600 dark:bg-blue-500" />Money in</span>
                <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-foreground/30" />Money out</span>
              </div>
            </div>
            <BarChart title="Cash flow by month" data={data} primaryLabel="Money in" secondaryLabel="Money out" format={short} />
          </div>
        </Panel>

        <div className="grid gap-4 md:grid-cols-5">
          <Panel className="md:col-span-3">
            <PanelHeader title="Latest transactions" action={<SegmentedControl label="Show" options={["All", "To review"]} value={filter} onValueChange={setFilter} />} />
            <ul className="divide-y divide-border/70 border-t border-border/70">
              {rows.map((t) => (
                <li key={t.name} className="flex items-center justify-between gap-3 px-4 py-2.5">
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium">{t.name}</div>
                    <div className="truncate text-xs text-muted-foreground">{t.detail}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    {t.review && <StatusPill tone="warning" appearance="tint">Review</StatusPill>}
                    <span className={t.amount > 0 ? "text-[13px] font-medium text-emerald-700 tabular-nums dark:text-emerald-400" : "text-[13px] font-medium tabular-nums"}>
                      {t.amount > 0 && "+"}{money(t.amount)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel className="md:col-span-2">
            <PanelHeader title="Month close" description="Due January 5" />
            <div className="px-4 pb-4">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="text-2xl font-semibold tracking-[-0.02em] tabular-nums">50%</span>
                <span className="text-xs text-muted-foreground">2 of 4 accounts done</span>
              </div>
              <TickProgress value={50} label="Month close progress" />
              <ul className="mt-4 space-y-2.5">
                {tasks.map((task) => (
                  <li key={task.label} className="flex items-center justify-between text-[13px]">
                    {task.label}
                    <StatusPill tone={task.tone}>{task.state}</StatusPill>
                  </li>
                ))}
              </ul>
            </div>
          </Panel>
        </div>
      </div>
    </AppShell>
  )
}

function Assistant() {
  const [messages, setMessages] = React.useState<string[]>([])
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-13 shrink-0 items-center gap-2 border-b border-border/70 px-4">
        <span className="text-[13px] font-semibold">Ask your books</span>
        <StatusPill tone="success" className="ml-auto">Up to date</StatusPill>
      </div>
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4">
        <ChatMessage from="user">What is left before I can close December?</ChatMessage>
        <ChatMessage from="assistant" className="text-[13px]">
          <p>Two things. The oven repair has no receipt yet, and the power bill needs a category.</p>
          <ul className="space-y-2">
            {["Add the $640.00 receipt", "Categorize City Power"].map((task) => (
              <li key={task} className="rounded-lg bg-card px-3 py-2 font-medium ring-1 ring-border/70">{task}</li>
            ))}
          </ul>
        </ChatMessage>
        {messages.map((message, i) => (
          <React.Fragment key={i}>
            <ChatMessage from="user">{message}</ChatMessage>
            <ChatMessage from="assistant" className="text-[13px]"><p>This is a demo reply. Connect your own model in the send handler.</p></ChatMessage>
          </React.Fragment>
        ))}
      </div>
      <div className="p-3">
        <PromptComposer placeholder="Ask a question" onSend={(text) => setMessages([...messages, text])} />
      </div>
    </div>
  )
}
