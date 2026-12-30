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
import { EmptyState } from "@/components/swank/empty-state"
import { LineChart } from "@/components/swank/line-chart"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { RoundedPie } from "@/components/swank/rounded-pie"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { StatCard, StatGroup } from "@/components/swank/stat-card"
import { Badge } from "@/components/swank/badge"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"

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
  { name: "Tea towel, set of 2", sold: 731, revenue: 13158, share: 39 },
  { name: "Soap dish", sold: 640, revenue: 8960, share: 27 },
  { name: "Beeswax candle", sold: 455, revenue: 5460, share: 16 },
]
const orders = [
  { id: "4821", who: "Julia Stone", total: 64, state: "Paid", tone: "green", when: "4 min ago" },
  { id: "4820", who: "Idris Kaplan", total: 212.5, state: "Packed", tone: "blue", when: "18 min ago" },
  { id: "4819", who: "Ryo Tanabe", total: 38, state: "Refunded", tone: "gray", when: "1 h ago" },
  { id: "4818", who: "Leela Varma", total: 149, state: "Paid", tone: "green", when: "2 h ago" },
  { id: "4817", who: "Tom Reed", total: 86.4, state: "Late", tone: "amber", when: "Yesterday" },
  { id: "4816", who: "Carla Pinto", total: 58, state: "Paid", tone: "green", when: "Yesterday" },
  { id: "4815", who: "Ana Beck", total: 321.5, state: "Packed", tone: "blue", when: "Yesterday" },
  { id: "4814", who: "Leo Marsh", total: 24, state: "Paid", tone: "green", when: "Monday" },
] as const
const channels = [
  ["Online store", 0.52],
  ["Shop", 0.3],
  ["Markets", 0.12],
  ["Wholesale", 0.06],
] as const
const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" })

export function SalesAnalytics() {
  const [active, setActive] = React.useState("Overview")
  const [range, setRange] = React.useState<"3M" | "6M" | "1Y">("1Y")
  const count = { "3M": 3, "6M": 6, "1Y": 12 }[range]
  const cut = <T,>(list: T[]) => list.slice(-count)
  const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)
  const total = sum(cut(revenue))
  const [open, setOpen] = React.useState({ products: false, orders: false })
  const compared = { "3M": "vs. last autumn", "6M": "vs. last year", "1Y": "vs. year before" }[range]
  const download = () => {
    const csv = [["Month", "Revenue", "Year before"], ...cut(months).map((month, i) => [month, cut(revenue)[i] * 1000, cut(before)[i] * 1000])]
    const url = URL.createObjectURL(new Blob([csv.map((row) => row.join(",")).join("\n")], { type: "text/csv" }))
    Object.assign(document.createElement("a"), { href: url, download: "sales.csv" }).click()
    URL.revokeObjectURL(url)
    toast(`${count} months exported`, { description: "sales.csv" })
  }
  const growth = Number(((sum(cut(revenue)) / sum(cut(before)) - 1) * 100).toFixed(1))
  // Rounded running sums, so the slices always add up to the total.
  const until = (end: number) => Math.round(total * channels.slice(0, end).reduce((sum, [, share]) => sum + share, 0))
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
          <SwankButton size="sm" onClick={download}>
            <Download />
            Export
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      {active !== "Overview" ? (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<LayoutDashboard />}
            title={`${active} goes here`}
            description="This screen shows the overview. Put your own page behind this link."
            action={
              <SwankButton size="sm" onClick={() => setActive("Overview")}>
                Back to the overview
              </SwankButton>
            }
          />
        </div>
      ) : (
        <>
          <div className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="text-xl font-semibold tracking-[-0.02em]">Sales</h1>
                <p className="text-[13px] text-muted-foreground">December was your best month so far.</p>
              </div>
              <SegmentedControl label="Range" options={["3M", "6M", "1Y"]} value={range} onValueChange={setRange} />
            </div>
            <StatGroup>
              <StatCard
                label="Revenue"
                value={`$${(total * 1000).toLocaleString("en-US")}`}
                change={growth}
                comparison={compared}
                trend={cut(revenue)}
              />
              <StatCard label="Orders" value={(total * 14).toLocaleString("en-US")} change={11.4} comparison={compared} trend={[4, 5, 5, 6, 8, 9]} />
              <StatCard label="Average order" value="$71.43" change={3.2} comparison={compared} trend={[5, 5, 6, 6, 6, 7]} />
              <StatCard label="Returns" value="2.1%" change={-0.6} comparison={compared} trend={[7, 6, 6, 5, 5, 4]} invert />
            </StatGroup>
            <div className="grid gap-4 lg:grid-cols-3">
              <Panel className="lg:col-span-2">
                <PanelHeader
                  title="Revenue"
                  description={range === "1Y" ? "This year against last year" : `The last ${count} months against the year before`}
                />
                <div className="px-4 pb-4">
                  <LineChart
                    legend
                    height={294}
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
                    slices={channels.map(([label], i) => ({ label, value: until(i + 1) - until(i) }))}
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
                    <SwankButton size="sm" variant="ghost" className="-my-1 -mr-2" onClick={() => setOpen({ ...open, products: !open.products })}>
                      {open.products ? "Show less" : "View all"}
                    </SwankButton>
                  }
                />
                <ol className="space-y-3.5 px-4 pb-5 text-[13px]">
                  {products.slice(0, open.products ? undefined : 5).map((p) => (
                    <li key={p.name}>
                      <div className="mb-1.5 flex justify-between">
                        <span className="font-medium">{p.name}</span>
                        <span className="tabular-nums">
                          <span className="mr-3 text-muted-foreground">{p.sold.toLocaleString("en-US")} sold</span>$
                          {p.revenue.toLocaleString("en-US")}
                        </span>
                      </div>
                      <div aria-hidden className="h-1.5 rounded-full bg-foreground/8">
                        <div className="h-full rounded-full bg-brand-600 dark:bg-brand-500" style={{ width: `${p.share}%` }} />
                      </div>
                    </li>
                  ))}
                </ol>
              </Panel>
              <Panel>
                <PanelHeader
                  title="Recent orders"
                  action={
                    <SwankButton size="sm" variant="ghost" className="-my-1 -mr-2" onClick={() => setOpen({ ...open, orders: !open.orders })}>
                      {open.orders ? "Show less" : "View all"}
                    </SwankButton>
                  }
                />
                <ul className="divide-y divide-border/70 border-t border-border/70 text-[13px]">
                  {orders.slice(0, open.orders ? undefined : 5).map((o) => (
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
        </>
      )}
      <Toaster />
    </AppShell>
  )
}
