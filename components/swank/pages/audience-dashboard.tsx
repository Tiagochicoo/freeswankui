"use client"

import * as React from "react"
import { AudioLines, ChartColumn, FileText, LayoutDashboard, Mail, MonitorPlay, Radio, TrendingUp } from "lucide-react"

import { ActivityHeatmap } from "@/components/swank/activity-heatmap"
import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { Badge } from "@/components/swank/badge"
import { BeforeAfterList } from "@/components/swank/before-after-list"
import { SwankButton } from "@/components/swank/button"
import { EmptyState } from "@/components/swank/empty-state"
import { Gauge } from "@/components/swank/gauge"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { PixelChart } from "@/components/swank/pixel-chart"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { StatCard, StatGroup } from "@/components/swank/stat-card"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

const channels = ["Newsletter", "Podcast", "Video"] as const
type Channel = (typeof channels)[number]
type View = "All" | Channel
const icons = { Newsletter: Mail, Podcast: AudioLines, Video: MonitorPlay }
const tints = {
  Newsletter: "bg-brand-500/12 text-brand-700 dark:text-brand-300",
  Podcast: "bg-violet-500/12 text-violet-700 dark:text-violet-300",
  Video: "bg-rose-500/12 text-rose-700 dark:text-rose-300",
}
const sections: NavSection[] = [
  {
    items: [
      { label: "Dashboard", icon: LayoutDashboard },
      { label: "Growth", icon: TrendingUp },
      { label: "Content", icon: FileText },
      { label: "Reports", icon: ChartColumn, items: [{ label: "Weekly" }, { label: "Monthly" }] },
    ],
  },
  {
    label: "Channels",
    items: [
      { label: "Newsletter", badge: "12k" },
      { label: "Podcast", badge: "4k" },
      { label: "Video", badge: "31k" },
    ],
  },
]
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const hours = ["6am", "8am", "10am", "12pm", "2pm", "4pm", "6pm", "8pm", "10pm"]
const number = (value: number) => value.toLocaleString("en-US")
const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)

/** One set of numbers per channel. "All" adds them up. */
const data: Record<
  Channel,
  { followers: number; gained: number[]; health: number; up: number; reach: number; replies: number; left: number; countries: number[]; /** Busiest column on a weekday and at the weekend. */ peak: [number, number] }
> = {
  Newsletter: { followers: 12000, gained: [90, 110, 120, 130, 160, 150, 170, 190, 180, 210, 230, 260], health: 84, up: 6, reach: 7320, replies: 214, left: 21, countries: [4200, 3100, 1900, 1200, 900, 700], peak: [1, 2] },
  Podcast: { followers: 4000, gained: [30, 40, 40, 50, 60, 50, 70, 80, 70, 90, 100, 120], health: 71, up: 2, reach: 8204, replies: 96, left: 5, countries: [1400, 900, 800, 300, 400, 200], peak: [1, 4] },
  Video: { followers: 31000, gained: [200, 230, 200, 240, 290, 280, 320, 370, 360, 420, 460, 530], health: 76, up: 4, reach: 58400, replies: 1312, left: 12, countries: [12800, 5200, 5200, 3600, 3000, 1200], peak: [6, 6] },
}
const countries = [
  ["United States", "US"],
  ["Germany", "DE"],
  ["Portugal", "PT"],
  ["Japan", "JP"],
  ["Brazil", "BR"],
  ["Nigeria", "NG"],
] as const
type Post = { title: string; channel: Channel; when: string; reach: number; replies: number; gained: number }
const posts: Post[] = [
  { title: "How we record in a wardrobe", channel: "Video", when: "Dec 27", reach: 24100, replies: 486, gained: 212 },
  { title: "Nobody reads the second paragraph", channel: "Newsletter", when: "Dec 29", reach: 7490, replies: 131, gained: 64 },
  { title: "Ten microphones, one kitchen", channel: "Video", when: "Dec 20", reach: 18700, replies: 402, gained: 148 },
  { title: "Episode 41, the night editor", channel: "Podcast", when: "Dec 28", reach: 4310, replies: 58, gained: 37 },
  { title: "A year of letters, in numbers", channel: "Newsletter", when: "Dec 22", reach: 7150, replies: 83, gained: 41 },
  { title: "Cutting an hour down to nine minutes", channel: "Video", when: "Dec 13", reach: 15600, replies: 294, gained: 96 },
  { title: "Episode 40, a radio on a boat", channel: "Podcast", when: "Dec 21", reach: 3894, replies: 38, gained: 29 },
  { title: "Episode 39, letters from listeners", channel: "Podcast", when: "Dec 14", reach: 3710, replies: 71, gained: 24 },
  { title: "Episode 38, silence on purpose", channel: "Podcast", when: "Dec 7", reach: 3520, replies: 22, gained: 18 },
  { title: "Our worst take of the year", channel: "Video", when: "Dec 5", reach: 13200, replies: 348, gained: 71 },
  { title: "What we cut, and why", channel: "Newsletter", when: "Dec 8", reach: 6810, replies: 47, gained: 26 },
  { title: "Three openings that worked", channel: "Newsletter", when: "Dec 15", reach: 6920, replies: 62, gained: 33 },
]
type Order = "Reach" | "Replies" | "Followers"
const field = { Reach: "reach", Replies: "replies", Followers: "gained" } as const

export function AudienceDashboard() {
  const [active, setActive] = React.useState("Dashboard")
  const [view, setView] = React.useState<View>("All")
  const [order, setOrder] = React.useState<Order>("Reach")
  const parts = view === "All" ? channels.map((name) => data[name]) : [data[view]]
  const followers = sum(parts.map((part) => part.followers))
  const gained = months.map((_, i) => sum(parts.map((part) => part.gained[i])))
  const health = Math.round(sum(parts.map((part) => part.health * part.followers)) / followers)
  const up = Math.round(sum(parts.map((part) => part.up * part.followers)) / followers)
  const byCountry = countries.map(([name, code], i) => ({ name, code, value: sum(parts.map((part) => part.countries[i])) }))
  const most = Math.max(...byCountry.map((country) => country.value))
  const heat = days.map((label, d) => ({
    label,
    values: hours.map((_, h) => {
      const each = parts.map(({ peak }) => 12 + 72 * Math.exp(-((h - peak[d > 4 ? 1 : 0]) ** 2) / 5) + ((d * 7 + h * 3) % 11))
      return Math.round(sum(each) / each.length)
    }),
  }))
  const shown = posts
    .filter((post) => view === "All" || post.channel === view)
    .sort((a, b) => b[field[order]] - a[field[order]])
    .slice(0, 5)
  const best = Math.max(...shown.map((post) => post[field[order]]))
  const choose = (label: string) => {
    const channel = channels.find((name) => name === label)
    setActive(channel ? "Dashboard" : label)
    if (channel || label === "Dashboard") setView(channel ?? "All")
  }
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Signalhouse", mark: <Radio /> }}
          sections={sections}
          active={active === "Dashboard" && view !== "All" ? view : active}
          onSelect={choose}
          user={{ name: "Ryo Tanabe", detail: "Editor" }}
        />
      }
      title={<Breadcrumb items={["Signalhouse", active]} />}
      actions={<ThemeToggle />}
    >
      {active !== "Dashboard" ? (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<ChartColumn />}
            title={`${active} goes here`}
            description="This screen shows the dashboard. Put your own page behind this link."
            action={<SwankButton onClick={() => choose("Dashboard")}>Back to the dashboard</SwankButton>}
          />
        </div>
      ) : (
        <div className="mx-auto grid max-w-6xl gap-4 p-4 sm:p-6 lg:grid-cols-3">
          <div className="flex flex-wrap items-end justify-between gap-3 lg:col-span-3">
            <div>
              <h1 className="text-xl font-semibold tracking-[-0.02em]">{view === "All" ? "Your audience" : `${view} audience`}</h1>
              <p className="mt-0.5 text-[13px] text-muted-foreground">
                {number(gained[11])} people joined in December, {number(gained[11] - gained[10])} more than in November.
              </p>
            </div>
            <SegmentedControl
              label="Channel"
              options={["All", ...channels]}
              value={view}
              onValueChange={setView}
              className="max-sm:flex max-sm:h-10 max-sm:w-full max-sm:*:h-9 max-sm:[&>label]:flex-1"
            />
          </div>
          <StatGroup className="max-sm:grid-cols-2 max-sm:divide-x max-sm:[&>:nth-child(2)]:border-r-0 max-sm:[&>:nth-child(3)]:border-b-0 lg:col-span-3">
            <StatCard label="Followers" value={number(followers)} change={Math.round((gained[11] / (followers - gained[11])) * 1000) / 10} comparison="this month" />
            <StatCard label="Reached this week" value={number(sum(parts.map((part) => part.reach)))} change={11} comparison="vs. last week" />
            <StatCard label="Replies this week" value={number(sum(parts.map((part) => part.replies)))} change={7} comparison="vs. last week" />
            <StatCard label="Left this week" value={number(sum(parts.map((part) => part.left)))} change={-9} invert comparison="vs. last week" />
          </StatGroup>
          <Panel className="lg:col-span-2">
            <PanelHeader title="New followers" description="Each month of 2026" className="pb-2" />
            <div className="px-4 pb-4">
              <PixelChart title="new followers" rows={10} data={gained.map((value, i) => ({ value, label: months[i] }))} />
            </div>
          </Panel>
          <Panel className="flex flex-col">
            <PanelHeader title="Audience health" description="Opens, replies and shares" />
            <div className="flex flex-1 items-center justify-center px-6 pb-6">
              <Gauge label="Audience health" value={health} caption={`${health >= 75 ? "Good" : "Fair"}, up ${up}`} />
            </div>
          </Panel>
          <Panel className="overflow-hidden lg:col-span-2">
            <PanelHeader
              title="What worked"
              description="The last 30 days"
              className="pb-3"
              action={<SegmentedControl label="Sort by" options={["Reach", "Replies", "Followers"]} value={order} onValueChange={setOrder} />}
            />
            <ol className="text-[13px]">
              {shown.map((post) => {
                const Icon = icons[post.channel]
                const value = post[field[order]]
                return (
                  <li key={post.title} className="flex items-center gap-3 border-t border-border/60 px-4 py-2.5">
                    <span aria-hidden className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg", tints[post.channel])}>
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{post.title}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {post.channel}, {post.when}
                      </span>
                    </span>
                    <span className="w-28 shrink-0 text-right max-sm:w-16">
                      <span className="font-medium tabular-nums">
                        {order === "Followers" && "+"}
                        {number(value)}
                      </span>
                      <span aria-hidden className="mt-1.5 ml-auto block h-1 overflow-hidden rounded-full bg-foreground/8">
                        <span
                          className="block h-full rounded-full bg-brand-600 transition-[width] duration-300 motion-reduce:transition-none dark:bg-brand-500"
                          style={{ width: `${(value / best) * 100}%` }}
                        />
                      </span>
                    </span>
                  </li>
                )
              })}
            </ol>
          </Panel>
          <Panel>
            <PanelHeader title="Where they are" />
            <ul className="space-y-3.5 px-4 pb-5 text-[13px]">
              {byCountry.map(({ name, code, value }) => (
                <li key={name} className="flex items-center gap-3">
                  <Badge aria-hidden className="w-8 justify-center">
                    {code}
                  </Badge>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2">
                      <span className="truncate">{name}</span>
                      <span className="tabular-nums">
                        {number(value)} <span className="inline-block w-8 text-right text-muted-foreground">{Math.round((value / followers) * 100)}%</span>
                      </span>
                    </div>
                    <div aria-hidden className="mt-1.5 h-1 rounded-full bg-foreground/8">
                      <div
                        className="h-full rounded-full bg-brand-600 transition-[width] duration-300 motion-reduce:transition-none dark:bg-brand-500"
                        style={{ width: `${(value / most) * 100}%` }}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel className="p-4 lg:col-span-2">
            <ActivityHeatmap title="When people tune in" rows={heat} columns={hours} format={(value) => `${value}% active`} />
          </Panel>
          <BeforeAfterList
            title="This week"
            since="vs. last week"
            rows={[
              { label: "Newsletter opens", value: "61%", change: 4, trend: [4, 5, 5, 6, 6, 7] },
              { label: "Podcast plays", value: "8,204", change: 11, trend: [3, 4, 4, 5, 6, 8] },
              { label: "Video minutes", value: "96k", change: 13, trend: [4, 4, 5, 7, 6, 8] },
              { label: "Average watch", value: "6:42", change: 5, trend: [5, 5, 6, 6, 7, 7] },
              { label: "Shares", value: "742", change: -3, trend: [7, 7, 8, 6, 6, 6] },
            ]}
          />
        </div>
      )}
    </AppShell>
  )
}
