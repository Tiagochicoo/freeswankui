"use client"

import * as React from "react"
import { Images, Lamp, LayoutDashboard, Mail, Megaphone, PanelsTopLeft, Plus, Target, Users } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { Badge, type BadgeTone } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { DataTable } from "@/components/swank/data-table"
import { Dialog } from "@/components/swank/dialog"
import { EmptyState } from "@/components/swank/empty-state"
import { MenuSelect } from "@/components/swank/menu-select"
import { NumberInput } from "@/components/swank/number-input"
import { Panel, PanelFooter, PanelHeader } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Select } from "@/components/swank/select"
import { StackedBars } from "@/components/swank/stacked-bars"
import { StatCard, StatGroup } from "@/components/swank/stat-card"
import { Switch } from "@/components/swank/switch"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"

const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const channels = [
  { label: "Search", values: [380, 440, 500, 480, 590, 660] },
  { label: "Social", values: [250, 290, 270, 360, 400, 470] },
  { label: "Email", values: [130, 140, 170, 180, 190, 240] },
]
const spend = [11900, 12800, 13400, 14600, 15300, 16200]
const visits = [6100, 6700, 7100, 8300, 9200, 10800]
const trials = [320, 345, 362, 401, 448, 504]
const customers = [92, 101, 112, 129, 144, 164]
/** What the new customers paid. */
const income = [44100, 49800, 54000, 61900, 67600, 76200]
const ranges = {
  "3M": { months: 3, title: "Marketing this quarter", before: "vs. last quarter", changes: [12.6, 21.3, -7.1, 6.4] },
  "6M": { months: 6, title: "Marketing this half", before: "vs. last half", changes: [6.1, 18.4, -10.4, 9.8] },
} as const
type Range = keyof typeof ranges

type Stage = "Ready" | "Warming up" | "New"
const tones: Record<Stage, BadgeTone> = { Ready: "green", "Warming up": "amber", New: "blue" }
type Lead = { name: string; company: string; source: string; score: number; stage: Stage; seen: string }
const leads: Lead[] = [
  { name: "Julia Stone", company: "Northfield Mill", source: "Search", score: 94, stage: "Ready", seen: "8 min ago" },
  { name: "Tom Reed", company: "Reed and Sons", source: "Email", score: 88, stage: "Ready", seen: "1 h ago" },
  { name: "Carla Pinto", company: "Plum Lane Bakery", source: "Social", score: 82, stage: "Ready", seen: "3 h ago" },
  { name: "Ana Beck", company: "Studio Beck", source: "Social", score: 71, stage: "Warming up", seen: "Today" },
  { name: "Ryo Tanabe", company: "Tanabe Ceramics", source: "Search", score: 64, stage: "Warming up", seen: "Yesterday" },
  { name: "Mina Okoye", company: "Okoye Print", source: "Email", score: 58, stage: "Warming up", seen: "Yesterday" },
  { name: "Leela Varma", company: "Lantern Labs", source: "Search", score: 52, stage: "New", seen: "Dec 28" },
  { name: "Idris Kaplan", company: "Cedar Works", source: "Social", score: 37, stage: "New", seen: "Dec 27" },
]
type Campaign = { name: string; channel: string; spent: number; budget: number; leads: number; on: boolean }
const firstCampaigns: Campaign[] = [
  { name: "Longer evenings", channel: "Search", spent: 6400, budget: 9000, leads: 512, on: true },
  { name: "Lamps for small rooms", channel: "Social", spent: 4100, budget: 5000, leads: 371, on: true },
  { name: "Winter letter", channel: "Email", spent: 600, budget: 800, leads: 188, on: true },
  { name: "Trade buyers", channel: "Search", spent: 2900, budget: 6000, leads: 97, on: true },
  { name: "Autumn sale", channel: "Social", spent: 3500, budget: 3500, leads: 264, on: false },
]

const sum = (values: readonly number[]) => values.reduce((all, value) => all + value, 0)
const full = (value: number) => value.toLocaleString("en-US")

export function MarketingAnalytics() {
  const [active, setActive] = React.useState("Dashboard")
  const [range, setRange] = React.useState<Range>("6M")
  const [source, setSource] = React.useState("All sources")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [called, setCalled] = React.useState<string[]>([])
  const [campaigns, setCampaigns] = React.useState(firstCampaigns)
  const [making, setMaking] = React.useState(false)
  const [draft, setDraft] = React.useState({ name: "", channel: "Search", budget: 2000 })

  const { months: count, title, before, changes } = ranges[range]
  const last = (values: number[]) => values.slice(-count)
  const total = (values: number[]) => sum(last(values))
  const series = channels.map((channel) => ({ ...channel, values: last(channel.values) }))
  const byMonth = months.map((_, i) => sum(channels.map((channel) => channel.values[i])))
  const [found, spent] = [total(byMonth), total(spend)]
  const funnel = [
    { label: "Visited", value: total(visits) },
    { label: "Left their email", value: found },
    { label: "Started a trial", value: total(trials) },
    { label: "Became a customer", value: total(customers) },
  ]
  const waiting = leads.filter((lead) => !called.includes(lead.name))
  const sections: NavSection[] = [
    {
      items: [
        { label: "Dashboard", icon: LayoutDashboard },
        { label: "Campaigns", icon: Megaphone, badge: campaigns.filter((campaign) => campaign.on).length || undefined },
        { label: "Leads", icon: Target, badge: waiting.length || undefined },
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
  const taken = campaigns.some((campaign) => campaign.name.toLowerCase() === draft.name.trim().toLowerCase())
  const start = () => {
    const name = draft.name.trim()
    if (!name || taken) return
    setCampaigns([{ ...draft, name, spent: 0, leads: 0, on: true }, ...campaigns])
    setDraft({ ...draft, name: "" })
    setMaking(false)
    setActive("Campaigns")
    toast(`${name} is running`, { tone: "success" })
  }
  const markCalled = () => {
    const old = called
    setCalled([...called, ...selected])
    toast(selected.size === 1 ? `${[...selected][0]} is off the list` : `${selected.size} leads are off the list`, {
      action: { label: "Undo", onClick: () => setCalled(old) },
    })
    setSelected(new Set())
  }
  const table = (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium">Leads to call first</h2>
        <MenuSelect label="Source" options={["All sources", "Search", "Social", "Email"]} value={source} onValueChange={setSource} align="end" />
      </div>
      <DataTable
        label="Leads"
        noun="leads"
        rows={waiting.filter((lead) => source === "All sources" || lead.source === source)}
        getRowId={(row) => row.name}
        getRowLabel={(row) => row.name}
        selected={selected}
        onSelectedChange={setSelected}
        defaultSort={{ id: "score", desc: true }}
        empty={<EmptyState icon={<Target />} title="No one to call" description="New leads show up here on their own." />}
        actions={
          <SwankButton size="sm" onClick={markCalled}>
            Mark as called
          </SwankButton>
        }
        columns={[
          {
            id: "name",
            header: "Lead",
            sortValue: (row) => row.name,
            className: "max-sm:w-full max-sm:max-w-0 max-sm:py-2.5",
            cell: (row) => (
              <span className="flex min-w-0 items-center gap-2.5">
                <SwankAvatar aria-hidden name={row.name} className="max-sm:size-8" />
                <span className="min-w-0">
                  <span className="block truncate font-medium">{row.name}</span>
                  <span className="block truncate text-xs text-muted-foreground sm:hidden">
                    {row.company} · {row.source}
                  </span>
                </span>
              </span>
            ),
          },
          { id: "company", header: "Company", sortValue: (row) => row.company, className: "max-sm:hidden", cell: (row) => row.company },
          {
            id: "source",
            header: "Source",
            sortValue: (row) => row.source,
            className: "max-md:hidden",
            cell: (row) => <span className="text-muted-foreground">{row.source}</span>,
          },
          {
            id: "seen",
            header: "Last visit",
            className: "max-lg:hidden",
            cell: (row) => <span className="text-muted-foreground tabular-nums">{row.seen}</span>,
          },
          {
            id: "stage",
            header: "Stage",
            className: "max-sm:hidden",
            cell: (row) => (
              <Badge appearance="outline" tone={tones[row.stage]}>
                {row.stage}
              </Badge>
            ),
          },
          {
            id: "score",
            header: "Fit",
            align: "end",
            sortValue: (row) => row.score,
            className: "pr-4",
            cell: (row) => (
              <>
                <span className="flex items-center justify-end gap-2 font-medium tabular-nums">
                  <span aria-hidden className="h-1.5 w-20 overflow-hidden rounded-full bg-foreground/10 max-sm:w-12">
                    <span className="block h-full rounded-full bg-emerald-600 dark:bg-emerald-500" style={{ width: `${row.score}%` }} />
                  </span>
                  {row.score}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground sm:hidden">{row.stage}</span>
              </>
            ),
          },
        ]}
      />
    </>
  )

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
          <SwankButton size="sm" variant="primary" onClick={() => setMaking(true)}>
            <Plus />
            New campaign
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      {active === "Dashboard" ? (
        <div className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
          <div className="flex items-end justify-between gap-3">
            <h1 className="text-xl font-semibold tracking-[-0.02em]">{title}</h1>
            <SegmentedControl label="Range" options={["3M", "6M"]} value={range} onValueChange={setRange} />
          </div>
          <StatGroup>
            <StatCard label="Spend" value={`$${full(spent)}`} change={changes[0]} comparison={before} invert trend={last(spend)} />
            <StatCard label="New leads" value={full(found)} change={changes[1]} comparison={before} trend={last(byMonth)} />
            <StatCard
              label="Cost per lead"
              value={`$${(spent / found).toFixed(2)}`}
              change={changes[2]}
              comparison={before}
              invert
              trend={last(spend.map((value, i) => value / byMonth[i]))}
            />
            <StatCard
              label="Return on spend"
              value={`${(total(income) / spent).toFixed(1)}x`}
              change={changes[3]}
              comparison={before}
              trend={last(income.map((value, i) => value / spend[i]))}
            />
          </StatGroup>
          <div className="grid gap-4 lg:grid-cols-5">
            <Panel className="lg:col-span-3">
              <PanelHeader title="Leads by channel" description="New leads per month" />
              <div className="px-4 pb-4">
                <StackedBars
                  title="Leads by channel"
                  height={256}
                  labels={last(months.map((_, i) => i)).map((i) => months[i])}
                  series={series}
                  format={full}
                />
              </div>
            </Panel>
            <Panel className="flex flex-col lg:col-span-2">
              <PanelHeader title="From visit to customer" description="Everyone who came by, step by step" />
              <ol className="flex flex-1 flex-col justify-between gap-3 px-4 pb-4 text-[13px]">
                {funnel.map((step, i) => (
                  <li key={step.label}>
                    <div className="mb-1.5 flex items-baseline justify-between tabular-nums">
                      <span>{step.label}</span>
                      <span>
                        {i > 0 && (
                          <span className="mr-2 text-xs text-muted-foreground">{((step.value / funnel[i - 1].value) * 100).toFixed(0)}% go on</span>
                        )}
                        <span className="font-medium">{full(step.value)}</span>
                      </span>
                    </div>
                    <div aria-hidden className="h-7 overflow-hidden rounded-lg bg-foreground/5">
                      <div
                        className="h-full rounded-lg bg-brand-600 transition-[width] duration-300 motion-reduce:transition-none dark:bg-brand-500"
                        style={{ width: `${Math.max(1.5, (step.value / funnel[0].value) * 100)}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ol>
              <PanelFooter>
                One in {Math.round(funnel[0].value / funnel[3].value)} visitors buys
                <span className="font-medium text-foreground tabular-nums">{((funnel[3].value / funnel[0].value) * 100).toFixed(1)}%</span>
              </PanelFooter>
            </Panel>
          </div>
          <div className="space-y-3 pt-2">{table}</div>
        </div>
      ) : active === "Leads" ? (
        <div className="mx-auto max-w-6xl space-y-3 p-4 sm:p-6">{table}</div>
      ) : active === "Campaigns" ? (
        <div className="mx-auto max-w-3xl p-4 sm:p-6">
          <h1 className="mb-4 text-xl font-semibold tracking-[-0.02em]">Campaigns</h1>
          <Panel>
            <ul className="divide-y divide-border/70 text-[13px]">
              {campaigns.map((campaign) => (
                <li key={campaign.name} className="flex items-center gap-4 p-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{campaign.name}</p>
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {campaign.channel}, {full(campaign.leads)} leads
                    </p>
                  </div>
                  <div className="w-28 shrink-0 text-right text-xs tabular-nums sm:w-44">
                    <p>
                      <span className="font-medium">${full(campaign.spent)}</span>
                      <span className="text-muted-foreground"> of ${full(campaign.budget)}</span>
                    </p>
                    <div aria-hidden className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-foreground/10">
                      <div
                        className={campaign.on ? "h-full rounded-full bg-brand-600 dark:bg-brand-500" : "h-full rounded-full bg-foreground/30"}
                        style={{ width: `${(campaign.spent / Math.max(1, campaign.budget)) * 100}%` }}
                      />
                    </div>
                  </div>
                  <Switch
                    label={<span className="sr-only">Run {campaign.name}</span>}
                    checked={campaign.on}
                    disabled={!campaign.on && campaign.spent >= campaign.budget}
                    onCheckedChange={(on) => setCampaigns(campaigns.map((item) => (item === campaign ? { ...item, on } : item)))}
                  />
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      ) : (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<Lamp />}
            title={`${active} goes here`}
            description="This example has the dashboard, campaigns and leads. Put your own page behind this link."
            action={
              <SwankButton size="sm" onClick={() => setActive("Dashboard")}>
                Back to the dashboard
              </SwankButton>
            }
          />
        </div>
      )}
      <Dialog
        open={making}
        onOpenChange={setMaking}
        title="New campaign"
        footer={
          <>
            <SwankButton onClick={() => setMaking(false)}>Cancel</SwankButton>
            <SwankButton variant="primary" disabled={!draft.name.trim() || taken} onClick={start}>
              Start
            </SwankButton>
          </>
        }
      >
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            start()
          }}
        >
          <TextField
            label="Name"
            value={draft.name}
            onValueChange={(name) => setDraft({ ...draft, name })}
            error={taken ? "Another campaign has this name." : undefined}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Channel"
              value={draft.channel}
              options={channels.map(({ label }) => ({ value: label, label }))}
              onValueChange={(channel) => setDraft({ ...draft, channel })}
            />
            <NumberInput
              label="Budget in dollars"
              value={draft.budget}
              min={100}
              step={100}
              onValueChange={(value) => setDraft({ ...draft, budget: value ?? 100 })}
            />
          </div>
          <button type="submit" className="hidden" tabIndex={-1} aria-hidden />
        </form>
      </Dialog>
      <Toaster />
    </AppShell>
  )
}
