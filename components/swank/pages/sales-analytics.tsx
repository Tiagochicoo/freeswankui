"use client"

import * as React from "react"
import {
  Boxes,
  ChartLine,
  CircleQuestionMark,
  Download,
  LayoutDashboard,
  Megaphone,
  Package,
  Settings,
  ShoppingBag,
  Store,
  Users,
} from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { LineChart } from "@/components/swank/line-chart"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { RoundedPie } from "@/components/swank/rounded-pie"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { StatCard, StatGroup } from "@/components/swank/stat-card"
import { Badge } from "@/components/swank/badge"
import { ThemeToggle } from "@/components/swank/theme-toggle"

const sections: NavSection[] = [
  {
    items: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "Orders", icon: ShoppingBag, badge: 12 },
      { label: "Products", icon: Package },
      { label: "Customers", icon: Users },
    ],
  },
  {
    label: "Reports",
    items: [
      { label: "Sales", icon: ChartLine },
      { label: "Marketing", icon: Megaphone },
      { label: "Stock", icon: Boxes },
    ],
  },
  {
    label: "Account",
    items: [
      { label: "Settings", icon: Settings },
      { label: "Help", icon: CircleQuestionMark },
    ],
  },
]
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const revenue = [42, 45, 51, 49, 58, 63, 61, 70, 74, 79, 92, 108]
const before = [35, 38, 40, 43, 46, 48, 52, 55, 57, 62, 71, 80]
const products = [
  { name: "Linen apron", sold: 842, revenue: 33680, share: 100 },
  { name: "Oak board", sold: 615, revenue: 30750, share: 91 },
  { name: "Stone mug", sold: 1104, revenue: 24288, share: 72 },
  { name: "Bread knife", sold: 388, revenue: 21340, share: 63 },
  { name: "Glass jar set", sold: 502, revenue: 15060, share: 45 },
]
const orders = [
  { id: "4821", who: "Julia Stone", total: 64, state: "Paid", tone: "green", when: "4 min ago" },
  { id: "4820", who: "Idris Kaplan", total: 212.5, state: "Packed", tone: "blue", when: "18 min ago" },
  { id: "4819", who: "Ryo Tanabe", total: 38, state: "Refunded", tone: "gray", when: "1 h ago" },
  { id: "4818", who: "Leela Varma", total: 149, state: "Paid", tone: "green", when: "2 h ago" },
  { id: "4817", who: "Tom Reed", total: 86.4, state: "Late", tone: "amber", when: "Yesterday" },
] as const
const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" })

export function SalesAnalytics() {
  const [active, setActive] = React.useState("Overview")
  const [range, setRange] = React.useState<"3M" | "6M" | "1Y">("1Y")
  const count = { "3M": 3, "6M": 6, "1Y": 12 }[range]
  const cut = <T,>(list: T[]) => list.slice(-count)
  const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)
  const growth = Number(((sum(cut(revenue)) / sum(cut(before)) - 1) * 100).toFixed(1))
  return (
    <AppShell
      variant="inset"
      sidebar={
        <AppSidebar
          workspace={{ name: "Tidewater Goods", mark: <Store /> }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Mina Okoye", detail: "Store manager" }}
        />
      }
      title={<Breadcrumb items={["Tidewater Goods", active]} />}
      actions={
        <>
          <SwankButton size="sm">
            <Download />
            Export
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      <div className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold tracking-[-0.02em]">Sales</h1>
            <p className="text-[13px] text-muted-foreground">December was your best month so far.</p>
          </div>
          <SegmentedControl label="Range" options={["3M", "6M", "1Y"]} value={range} onValueChange={setRange} />
        </div>
        <StatGroup>
          <StatCard label="Revenue" value={money(sum(cut(revenue)) * 1000)} change={growth} comparison="vs. year before" trend={cut(revenue)} />
          <StatCard
            label="Orders"
            value={(sum(cut(revenue)) * 14).toLocaleString("en-US")}
            change={11.4}
            comparison="vs. year before"
            trend={[4, 5, 5, 6, 8, 9]}
          />
          <StatCard label="Average order" value="$71.40" change={3.2} comparison="vs. year before" trend={[5, 5, 6, 6, 6, 7]} />
          <StatCard label="Returns" value="2.1%" change={-0.6} comparison="vs. year before" trend={[7, 6, 6, 5, 5, 4]} invert />
        </StatGroup>
        <div className="grid gap-4 lg:grid-cols-3">
          <Panel className="lg:col-span-2">
            <PanelHeader title="Revenue" description="This year against last year" />
            <div className="px-4 pb-4">
              <LineChart
                legend
                title="Revenue by month"
                labels={cut(months)}
                format={(value) => `$${value}k`}
                series={[
                  { label: "This year", values: cut(revenue) },
                  { label: "Last year", values: cut(before), dashed: true, color: "var(--muted-foreground)" },
                ]}
              />
            </div>
          </Panel>
          <Panel>
            <PanelHeader title="By channel" description="Share of revenue" />
            <div className="px-4 pb-5">
              <RoundedPie
                title="Total"
                format={(value) => `$${value}k`}
                slices={[
                  { label: "Online store", value: 412 },
                  { label: "Shop", value: 236 },
                  { label: "Markets", value: 98 },
                  { label: "Wholesale", value: 46 },
                ]}
                className="gap-4"
              />
            </div>
          </Panel>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Panel>
            <PanelHeader
              title="Top products"
              action={
                <SwankButton size="sm" variant="ghost">
                  View all
                </SwankButton>
              }
            />
            <ol className="space-y-3.5 px-4 pb-5 text-[13px]">
              {products.map((p) => (
                <li key={p.name}>
                  <div className="mb-1.5 flex justify-between">
                    <span className="font-medium">{p.name}</span>
                    <span className="tabular-nums">
                      <span className="mr-3 text-muted-foreground">{p.sold} sold</span>
                      {money(p.revenue)}
                    </span>
                  </div>
                  <div aria-hidden className="h-1.5 rounded-full bg-foreground/8">
                    <div className="h-full rounded-full bg-blue-600 dark:bg-blue-500" style={{ width: `${p.share}%` }} />
                  </div>
                </li>
              ))}
            </ol>
          </Panel>
          <Panel>
            <PanelHeader
              title="Recent orders"
              action={
                <SwankButton size="sm" variant="ghost">
                  View all
                </SwankButton>
              }
            />
            <ul className="divide-y divide-border/70 border-t border-border/70 text-[13px]">
              {orders.map((o) => (
                <li key={o.id} className="flex items-center gap-3 px-4 py-2.5">
                  <SwankAvatar name={o.who} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{o.who}</p>
                    <p className="text-xs text-muted-foreground">
                      Order {o.id}, {o.when}
                    </p>
                  </div>
                  <Badge appearance="outline" tone={o.tone}>
                    {o.state}
                  </Badge>
                  <span className="w-16 text-right font-medium tabular-nums">{money(o.total)}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </AppShell>
  )
}
