"use client"

import * as React from "react"
import { Images, Lamp, LayoutDashboard, Mail, Megaphone, PanelsTopLeft, Plus, Target, Users } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { Badge, type BadgeTone } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { DataTable } from "@/components/swank/data-table"
import { MenuSelect } from "@/components/swank/menu-select"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { StackedBars } from "@/components/swank/stacked-bars"
import { StatCard, StatGroup } from "@/components/swank/stat-card"
import { ThemeToggle } from "@/components/swank/theme-toggle"

const sections: NavSection[] = [
  {
    items: [
      { label: "Dashboard", icon: LayoutDashboard },
      { label: "Campaigns", icon: Megaphone, badge: 4 },
      { label: "Leads", icon: Target, badge: 38 },
      { label: "Audiences", icon: Users },
    ],
  },
  {
    label: "Create",
    items: [
      { label: "Emails", icon: Mail },
      { label: "Landing pages", icon: PanelsTopLeft },
      { label: "Assets", icon: Images },
    ],
  },
]
const channels = [
  { label: "Search", values: [18, 21, 24, 23, 28, 31] },
  { label: "Social", values: [12, 14, 13, 17, 19, 22] },
  { label: "Email", values: [9, 9, 11, 12, 12, 15] },
]
const funnel = [
  { label: "Visited", value: 48200 },
  { label: "Signed up", value: 6140 },
  { label: "Started a trial", value: 2380 },
  { label: "Became a customer", value: 742 },
]
type Lead = { name: string; company: string; source: string; score: number; stage: string; tone: BadgeTone }
const leads: Lead[] = [
  { name: "Julia Stone", company: "Northfield Mill", source: "Search", score: 94, stage: "Ready", tone: "green" },
  { name: "Tom Reed", company: "Reed and Sons", source: "Email", score: 88, stage: "Ready", tone: "green" },
  { name: "Ana Beck", company: "Studio Beck", source: "Social", score: 71, stage: "Warming up", tone: "amber" },
  { name: "Ryo Tanabe", company: "Tanabe Ceramics", source: "Search", score: 64, stage: "Warming up", tone: "amber" },
  { name: "Leela Varma", company: "Lantern Labs", source: "Event", score: 52, stage: "New", tone: "blue" },
  { name: "Idris Kaplan", company: "Cedar Works", source: "Social", score: 37, stage: "New", tone: "blue" },
]

export function MarketingAnalytics() {
  const [active, setActive] = React.useState("Dashboard")
  const [source, setSource] = React.useState("All sources")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Lantern", mark: <Lamp />, tint: "bg-orange-500" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Leela Varma", detail: "Growth" }}
        />
      }
      title={<Breadcrumb items={["Lantern", active]} />}
      actions={
        <>
          <SwankButton size="sm" variant="primary">
            <Plus />
            New campaign
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      <div className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
        <h1 className="text-xl font-semibold tracking-[-0.02em]">Marketing this half</h1>
        <StatGroup>
          <StatCard label="Spend" value="$84,200" change={6.1} comparison="vs. last half" invert trend={[4, 5, 5, 6, 6, 7]} />
          <StatCard label="New leads" value="6,140" change={18.4} comparison="vs. last half" trend={[3, 4, 5, 6, 8, 9]} />
          <StatCard label="Cost per lead" value="$13.71" change={-10.4} comparison="vs. last half" invert trend={[9, 8, 8, 7, 6, 6]} />
          <StatCard label="Return on spend" value="4.2x" change={9.8} comparison="vs. last half" trend={[4, 4, 5, 5, 6, 7]} />
        </StatGroup>
        <div className="grid gap-4 lg:grid-cols-5">
          <Panel className="lg:col-span-3">
            <PanelHeader title="Leads by channel" description="Thousands per month" />
            <div className="px-4 pb-4">
              <StackedBars
                title="Leads by channel"
                labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
                series={channels}
                format={(value) => `${value}k`}
              />
            </div>
          </Panel>
          <Panel className="lg:col-span-2">
            <PanelHeader title="From visit to customer" />
            <ol className="space-y-3 px-4 pb-5 text-[13px]">
              {funnel.map((step, i) => (
                <li key={step.label}>
                  <div className="mb-1 flex justify-between">
                    <span>{step.label}</span>
                    <span className="tabular-nums">
                      <span className="mr-2 text-muted-foreground">{i ? `${((step.value / funnel[i - 1].value) * 100).toFixed(0)}%` : ""}</span>
                      <span className="font-medium">{step.value.toLocaleString("en-US")}</span>
                    </span>
                  </div>
                  <div
                    className="h-7 rounded-lg bg-blue-600 dark:bg-blue-500"
                    style={{ width: `${Math.max(5, (step.value / funnel[0].value) ** 0.45 * 100)}%`, opacity: 1 - i * 0.18 }}
                  />
                </li>
              ))}
            </ol>
          </Panel>
        </div>
        <div className="flex items-center justify-between pt-2">
          <h2 className="font-medium">Leads to call first</h2>
          <MenuSelect
            label="Source"
            options={["All sources", "Search", "Social", "Email", "Event"]}
            value={source}
            onValueChange={setSource}
            align="end"
          />
        </div>
        <DataTable
          label="Leads"
          noun="leads"
          rows={leads.filter((lead) => source === "All sources" || lead.source === source)}
          getRowId={(row) => row.name}
          getRowLabel={(row) => row.name}
          selected={selected}
          onSelectedChange={setSelected}
          columns={[
            {
              id: "name",
              header: "Lead",
              sortValue: (row) => row.name,
              cell: (row) => (
                <span className="flex items-center gap-2 font-medium">
                  <SwankAvatar name={row.name} />
                  {row.name}
                </span>
              ),
            },
            { id: "company", header: "Company", sortValue: (row) => row.company, cell: (row) => row.company },
            { id: "source", header: "Source", cell: (row) => <Badge>{row.source}</Badge> },
            {
              id: "score",
              header: "Fit",
              sortValue: (row) => row.score,
              cell: (row) => (
                <span className="flex items-center gap-2 tabular-nums">
                  <span aria-hidden className="h-1.5 w-20 overflow-hidden rounded-full bg-foreground/10">
                    <span className="block h-full rounded-full bg-emerald-600 dark:bg-emerald-500" style={{ width: `${row.score}%` }} />
                  </span>
                  {row.score}
                </span>
              ),
            },
            {
              id: "stage",
              header: "Stage",
              cell: (row) => (
                <Badge appearance="outline" tone={row.tone}>
                  {row.stage}
                </Badge>
              ),
            },
          ]}
        />
      </div>
    </AppShell>
  )
}
