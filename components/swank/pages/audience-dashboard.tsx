"use client"

import * as React from "react"
import { ChartColumn, FileText, LayoutDashboard, Radio, TrendingUp } from "lucide-react"

import { ActivityHeatmap } from "@/components/swank/activity-heatmap"
import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { Badge } from "@/components/swank/badge"
import { BeforeAfterList } from "@/components/swank/before-after-list"
import { Gauge } from "@/components/swank/gauge"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { PixelChart } from "@/components/swank/pixel-chart"
import { ThemeToggle } from "@/components/swank/theme-toggle"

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
const hours = ["6am", "8am", "10am", "12pm", "2pm", "4pm", "6pm", "8pm", "10pm"]
const heat = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label, d) => ({
  label,
  values: hours.map((_, h) =>
    Math.round(12 + 56 * Math.exp(-((h - (d > 4 ? 5 : 2)) ** 2) / 5) + 40 * Math.exp(-((h - 7) ** 2) / 3) + ((d * 7 + h * 3) % 11))
  ),
}))
const countries = [
  ["United States", 18400, "US"],
  ["Germany", 9200, "DE"],
  ["Portugal", 7900, "PT"],
  ["Japan", 5100, "JP"],
  ["Brazil", 4300, "BR"],
  ["Nigeria", 2100, "NG"],
] as const

export function AudienceDashboard() {
  const [active, setActive] = React.useState("Dashboard")
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Signalhouse", mark: <Radio /> }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Ryo Tanabe", detail: "Editor" }}
        />
      }
      title={<Breadcrumb items={["Signalhouse", active]} />}
      actions={<ThemeToggle />}
    >
      <div className="mx-auto grid max-w-6xl gap-4 p-4 sm:p-6 lg:grid-cols-3">
        <Panel className="flex flex-col">
          <PanelHeader title="Audience health" description="Opens, replies and shares" />
          <div className="flex flex-1 items-center justify-center px-6 pb-6">
            <Gauge label="Audience health" value={78} caption="Good, up 4" />
          </div>
        </Panel>
        <Panel className="lg:col-span-2">
          <PanelHeader title="New followers" />
          <div className="px-4 pb-4">
            <PixelChart
              title="new followers"
              rows={10}
              data={[320, 380, 360, 420, 510, 480, 560, 640, 610, 720, 790, 910].map((value, i) => ({
                value,
                label: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
              }))}
            />
          </div>
        </Panel>
        <Panel className="p-4 lg:col-span-2">
          <ActivityHeatmap title="When people read" rows={heat} columns={hours} format={(value) => `${value}% active`} />
        </Panel>
        <Panel>
          <PanelHeader title="Where they are" />
          <ul className="space-y-3 px-4 pb-5 text-[13px]">
            {countries.map(([name, value, code]) => (
              <li key={name} className="flex items-center gap-3">
                <Badge className="w-8 justify-center">{code}</Badge>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between">
                    <span className="truncate">{name}</span>
                    <span className="text-muted-foreground tabular-nums">{value.toLocaleString("en-US")}</span>
                  </div>
                  <div aria-hidden className="mt-1 h-1 rounded-full bg-foreground/8">
                    <div className="h-full rounded-full bg-violet-500" style={{ width: `${(value / countries[0][1]) * 100}%` }} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
        <BeforeAfterList
          className="lg:col-span-3"
          title="This week"
          since="Compared with last week"
          rows={[
            { label: "Newsletter opens", value: "61%", change: 4, trend: [4, 5, 5, 6, 6, 7] },
            { label: "Podcast plays", value: "8,204", change: 11, trend: [3, 4, 4, 5, 6, 8] },
            { label: "Unsubscribes", value: "38", change: -9, invert: true, trend: [8, 7, 7, 6, 6, 5] },
          ]}
        />
      </div>
    </AppShell>
  )
}
