"use client"

import * as React from "react"
import { ArrowLeftRight, ArrowUpDown, Bell, ChartCandlestick, History, Vault, Wallet } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankButton } from "@/components/swank/button"
import { DataTable } from "@/components/swank/data-table"
import { KpiChart } from "@/components/swank/kpi-chart"
import { MenuSelect } from "@/components/swank/menu-select"
import { NumberInput } from "@/components/swank/number-input"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Sparkline } from "@/components/swank/sparkline"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

type Coin = { name: string; code: string; price: number; change: number; held: number; tint: string; trend: number[] }
const coins: Coin[] = [
  { name: "Bitcoin", code: "BTC", price: 64210, change: 2.1, held: 0.42, tint: "bg-orange-500", trend: [4, 5, 4, 6, 6, 8] },
  { name: "Ethereum", code: "ETH", price: 3120, change: -1.4, held: 5.1, tint: "bg-indigo-500", trend: [8, 7, 7, 6, 6, 5] },
  { name: "Solana", code: "SOL", price: 142.5, change: 5.8, held: 38, tint: "bg-violet-500", trend: [3, 3, 5, 5, 7, 9] },
  { name: "Cardano", code: "ADA", price: 0.48, change: 0.6, held: 6200, tint: "bg-blue-500", trend: [5, 5, 5, 6, 5, 6] },
  { name: "Litecoin", code: "LTC", price: 81.3, change: -0.3, held: 12, tint: "bg-slate-500", trend: [6, 6, 5, 6, 5, 5] },
]
const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" })
const sections: NavSection[] = [
  {
    items: [
      { label: "Portfolio", icon: Wallet },
      { label: "Markets", icon: ChartCandlestick },
      { label: "Swap", icon: ArrowLeftRight },
      { label: "Activity", icon: History },
      { label: "Alerts", icon: Bell, badge: 2 },
    ],
  },
]

function CoinMark({ coin }: { coin: Coin }) {
  return (
    <span aria-hidden className={cn("flex size-7 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white", coin.tint)}>
      {coin.code}
    </span>
  )
}

export function CryptoPortfolio() {
  const [active, setActive] = React.useState("Portfolio")
  const [range, setRange] = React.useState<"1W" | "1M" | "1Y">("1M")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [from, setFrom] = React.useState("BTC")
  const [to, setTo] = React.useState("ETH")
  const [amount, setAmount] = React.useState(0.1)
  const total = coins.reduce((sum, coin) => sum + coin.price * coin.held, 0)
  const points = { "1W": 7, "1M": 30, "1Y": 52 }[range]
  const values = Array.from({ length: points }, (_, i) =>
    Math.round(total * (0.82 + (i / (points - 1)) * 0.18 + Math.sin(i * 0.8) * 0.014 * (1 - i / (points - 1))))
  )
  const find = (code: string) => coins.find((coin) => coin.code === code)!
  const codes = coins.map((coin) => coin.code)
  return (
    <AppShell
      variant="inset"
      sidebar={
        <AppSidebar
          workspace={{ name: "Coinkeep", mark: <Vault />, tint: "bg-emerald-600" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Idris Kaplan", detail: "Sample data" }}
        />
      }
      title={<Breadcrumb items={["Coinkeep", active]} />}
      actions={<ThemeToggle />}
    >
      <div className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
        <div className="grid gap-4 lg:grid-cols-3">
          <KpiChart
            className="lg:col-span-2"
            title="Balance"
            value={money(total)}
            change={4.6}
            comparison="in this range"
            action={<SegmentedControl label="Range" options={["1W", "1M", "1Y"]} value={range} onValueChange={setRange} />}
            labels={values.map((_, i) => `Day ${i + 1}`)}
            format={(value) => `$${Math.round(value / 1000)}k`}
            series={[{ label: "Balance", values, color: "var(--color-emerald-500)" }]}
          />
          <Panel>
            <PanelHeader title="Quick swap" description="Demo only, nothing is traded" />
            <form className="space-y-2 px-4 pb-4 text-[13px]" onSubmit={(event) => event.preventDefault()}>
              <NumberInput label="You pay" unit={from} min={0} step={0.1} value={amount} onValueChange={setAmount} />
              <div className="flex items-center justify-between">
                <MenuSelect label="Pay with" options={codes} value={from} onValueChange={setFrom} />
                <SwankButton
                  size="icon"
                  variant="ghost"
                  aria-label="Switch coins"
                  onClick={() => {
                    setFrom(to)
                    setTo(from)
                  }}
                >
                  <ArrowUpDown />
                </SwankButton>
                <MenuSelect label="Get" options={codes} value={to} onValueChange={setTo} align="end" />
              </div>
              <div className="rounded-xl bg-muted/60 p-3">
                <p className="text-xs text-muted-foreground">You get about</p>
                <p className="text-lg font-semibold tabular-nums">
                  {((amount * find(from).price) / find(to).price).toLocaleString("en-US", { maximumFractionDigits: 4 })} {to}
                </p>
              </div>
              <SwankButton type="submit" variant="primary" className="w-full" disabled={from === to || amount <= 0}>
                Review swap
              </SwankButton>
            </form>
          </Panel>
        </div>
        <DataTable
          label="Coins"
          noun="coins"
          rows={coins}
          getRowId={(row) => row.code}
          getRowLabel={(row) => row.name}
          selected={selected}
          onSelectedChange={setSelected}
          columns={[
            {
              id: "coin",
              header: "Coin",
              sortValue: (row) => row.name,
              cell: (row) => (
                <span className="flex items-center gap-2.5 font-medium">
                  <CoinMark coin={row} />
                  {row.name}
                  <span className="font-normal text-muted-foreground">{row.code}</span>
                </span>
              ),
            },
            { id: "price", header: "Price", align: "end", sortValue: (row) => row.price, cell: (row) => money(row.price) },
            {
              id: "change",
              header: "24 h",
              align: "end",
              sortValue: (row) => row.change,
              cell: (row) => (
                <span className={row.change >= 0 ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"}>
                  {row.change > 0 && "+"}
                  {row.change}%
                </span>
              ),
            },
            {
              id: "trend",
              header: "Trend",
              cell: (row) => (
                <Sparkline
                  values={row.trend}
                  className={row.change >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}
                />
              ),
            },
            { id: "held", header: "You hold", align: "end", cell: (row) => `${row.held.toLocaleString("en-US")} ${row.code}` },
            {
              id: "worth",
              header: "Worth",
              align: "end",
              sortValue: (row) => row.price * row.held,
              cell: (row) => <span className="font-medium">{money(row.price * row.held)}</span>,
            },
          ]}
        />
      </div>
    </AppShell>
  )
}
