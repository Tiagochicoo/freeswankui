"use client"

import * as React from "react"
import { ArrowLeftRight, ArrowUpDown, Bell, ChartCandlestick, ChevronDown, ChevronUp, CirclePlus, History, Vault, Wallet, X } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankButton } from "@/components/swank/button"
import { Dialog } from "@/components/swank/dialog"
import { EmptyState } from "@/components/swank/empty-state"
import { KpiChart } from "@/components/swank/kpi-chart"
import { MenuSelect } from "@/components/swank/menu-select"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Sparkline } from "@/components/swank/sparkline"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Coin = { name: string; code: string; price: number; /** Percent since yesterday. */ change: number; /** Price a year ago, as a share of today's. */ from: number; tint: string }
const coins: Coin[] = [
  { name: "Bitcoin", code: "BTC", price: 64210, change: 2.1, from: 0.66, tint: "bg-orange-500" },
  { name: "Ethereum", code: "ETH", price: 3120, change: -1.4, from: 0.81, tint: "bg-indigo-500" },
  { name: "Solana", code: "SOL", price: 142.5, change: 5.8, from: 0.52, tint: "bg-violet-500" },
  { name: "Cardano", code: "ADA", price: 0.48, change: 0.6, from: 1.12, tint: "bg-blue-500" },
  { name: "Litecoin", code: "LTC", price: 81.3, change: -0.3, from: 1.05, tint: "bg-slate-500" },
]
const startHeld: Record<string, number> = { BTC: 0.42, ETH: 5.1, SOL: 38, ADA: 6200, LTC: 12 }
type Entry = { id: string; kind: "swap" | "buy"; title: string; when: string; value: string }
const startActivity: Entry[] = [
  { id: "a", kind: "buy", title: "Bought 0.02 BTC", when: "Yesterday, 18:20", value: "$1,257.80" },
  { id: "b", kind: "swap", title: "Swapped LTC for SOL", when: "December 27", value: "$412.00" },
  { id: "c", kind: "buy", title: "Bought 0.6 ETH", when: "December 22", value: "$1,911.60" },
  { id: "d", kind: "swap", title: "Swapped ADA for BTC", when: "December 15", value: "$650.40" },
  { id: "e", kind: "buy", title: "Bought 9 SOL", when: "December 9", value: "$1,098.90" },
]
const money = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: value > 0 && value < 1 ? 4 : 2 })
const amountOf = (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: value < 10 ? 4 : 2 })
const fee = 0.004
const find = (code: string) => coins.find((coin) => coin.code === code)!
const codes = coins.map((coin) => coin.code)

const ranges = { "1W": { points: 7, days: 1, part: 0.03 }, "1M": { points: 30, days: 1, part: 0.12 }, "1Y": { points: 53, days: 7, part: 1 } }
type Range = keyof typeof ranges
const today = Date.UTC(2026, 11, 30)
const dayName = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
const labelsOf = (range: Range) =>
  Array.from({ length: ranges[range].points }, (_, i) => dayName.format(today - (ranges[range].points - 1 - i) * ranges[range].days * 86_400_000))

/** Made-up prices that wander, and end at today's price. */
function history(coin: Coin, range: Range) {
  const { points, part } = ranges[range]
  const seed = codes.indexOf(coin.code) * 2.4 + part * 5
  const start = 1 - (1 - coin.from) * part
  return Array.from({ length: points }, (_, i) => {
    if (i === points - 1) return coin.price
    if (i === points - 2 && range !== "1Y") return coin.price / (1 + coin.change / 100)
    const t = i / (points - 1)
    const wave = Math.sin(t * 7 + seed) * 0.5 + Math.sin(t * 17 + seed * 2) * 0.3 + Math.sin(i * 2.1 + seed * 3) * 0.2
    return coin.price * (start + (1 - start) * t + wave * (0.02 + part * 0.07) * Math.min(1, (1 - t) * 4))
  })
}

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
type SortKey = "name" | "price" | "change" | "worth"

function CoinMark({ coin, className }: { coin: Coin; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-full bg-linear-to-b from-white/25 to-black/10 text-[9px] font-bold tracking-tight text-white shadow-[0_1px_2px_rgb(0_0_0/0.2)] inset-ring inset-ring-white/20",
        coin.tint,
        className
      )}
    >
      {coin.code}
    </span>
  )
}

function Change({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("tabular-nums", value >= 0 ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400", className)}>
      {value > 0 ? "+" : value < 0 ? "−" : ""}
      {Math.abs(value).toFixed(1)}%
    </span>
  )
}

export function CryptoPortfolio() {
  const [active, setActive] = React.useState("Portfolio")
  const [held, setHeld] = React.useState(startHeld)
  const [activity, setActivity] = React.useState(startActivity)
  const [range, setRange] = React.useState<Range>("1M")
  const [picked, setPicked] = React.useState<string>()
  const [sort, setSort] = React.useState<{ key: SortKey; desc: boolean }>({ key: "worth", desc: true })
  const [from, setFrom] = React.useState("BTC")
  const [to, setTo] = React.useState("ETH")
  const [amount, setAmount] = React.useState("0.1")
  const [review, setReview] = React.useState(false)
  const chart = React.useRef<HTMLDivElement>(null)
  const pick = (code: string) => {
    setPicked(picked === code ? undefined : code)
    chart.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  }

  const worth = (coin: Coin) => coin.price * held[coin.code]
  const total = coins.reduce((sum, coin) => sum + worth(coin), 0)
  const coin = picked ? find(picked) : undefined
  const values = React.useMemo(() => {
    if (picked) return history(find(picked), range)
    const all = coins.map((item) => history(item, range).map((price) => price * held[item.code]))
    return all[0].map((_, i) => all.reduce((sum, line) => sum + line[i], 0))
  }, [picked, range, held])
  const change = Math.round((values.at(-1)! / values[0] - 1) * 1000) / 10
  const rows = [...coins].sort((a, b) => {
    const order = sort.key === "name" ? a.name.localeCompare(b.name) : sort.key === "worth" ? worth(a) - worth(b) : a[sort.key] - b[sort.key]
    return sort.desc ? -order : order
  })

  const pay = Number(amount.replace(",", ".")) || 0
  const get = (pay * find(from).price * (1 - fee)) / find(to).price
  const short = pay > held[from]
  const swap = () => {
    const before = { held, activity }
    const value = money(pay * find(from).price)
    setHeld({ ...held, [from]: held[from] - pay, [to]: held[to] + get })
    setActivity([{ id: crypto.randomUUID(), kind: "swap", title: `Swapped ${from} for ${to}`, when: "Just now", value }, ...activity])
    setReview(false)
    setAmount("")
    toast(`You got ${amountOf(get)} ${to}`, {
      tone: "success",
      action: {
        label: "Undo",
        onClick: () => {
          setHeld(before.held)
          setActivity(before.activity)
        },
      },
    })
  }
  const heading = (label: string, key: SortKey, className?: string) => {
    const on = sort.key === key
    const Arrow = on && !sort.desc ? ChevronUp : ChevronDown
    return (
      <th scope="col" aria-sort={on ? (sort.desc ? "descending" : "ascending") : undefined} className={cn("h-9 px-3 font-medium", className)}>
        <button
          type="button"
          onClick={() => setSort({ key, desc: on ? !sort.desc : key !== "name" })}
          className={cn(
            "group -mx-1.5 inline-flex h-7 items-center gap-1 rounded-md px-1.5 whitespace-nowrap outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
            on && "text-foreground",
            className?.includes("text-right") && "flex-row-reverse"
          )}
        >
          {label}
          <Arrow aria-hidden className={cn("size-3", !on && "opacity-0 group-hover:opacity-60")} />
        </button>
      </th>
    )
  }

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
      {active !== "Portfolio" ? (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<Wallet />}
            title={`${active} goes here`}
            description="This screen shows the portfolio. Put your own page behind this link."
            action={<SwankButton onClick={() => setActive("Portfolio")}>Back to portfolio</SwankButton>}
          />
        </div>
      ) : (
        <div className="mx-auto grid max-w-6xl gap-4 p-4 sm:p-6 lg:grid-cols-3">
          <div ref={chart} className="scroll-m-4 lg:col-span-2">
            <KpiChart
              title={coin ? `${coin.name} price` : "Balance"}
              value={money(coin ? coin.price : total)}
              change={change}
              comparison={{ "1W": "in the last week", "1M": "in the last month", "1Y": "in the last year" }[range]}
              action={
                <div className="flex items-center gap-1.5">
                  {coin && (
                    <SwankButton size="sm" variant="ghost" onClick={() => setPicked(undefined)}>
                      <X />
                      {coin.code}
                    </SwankButton>
                  )}
                  <SegmentedControl label="Range" options={["1W", "1M", "1Y"]} value={range} onValueChange={setRange} />
                </div>
              }
              fit
              height={250}
              labels={labelsOf(range)}
              format={money}
              formatTick={(value) => (value >= 1000 ? `$${Number((value / 1000).toFixed(1))}k` : `$${Number(value.toPrecision(3))}`)}
              series={[
                {
                  label: coin ? "Price" : "Balance",
                  values: values.map((value) => (value < 1 ? Number(value.toFixed(4)) : Number(value.toFixed(2)))),
                  color: change >= 0 ? "var(--color-emerald-500)" : "var(--color-red-500)",
                },
              ]}
            />
          </div>
          <Panel className="flex flex-col max-lg:order-1">
            <PanelHeader title="Quick swap" description="Demo only, nothing is traded" className="pb-3" />
            <form
              className="flex flex-1 flex-col px-4 pb-4 text-[13px]"
              onSubmit={(event) => {
                event.preventDefault()
                if (pay > 0 && !short) setReview(true)
              }}
            >
              <div className="relative">
                <div
                  className={cn(
                    "rounded-xl bg-muted/50 p-3 ring-1 ring-border/70 transition-shadow ring-inset focus-within:ring-2 focus-within:ring-ring",
                    short && "ring-red-500/60 focus-within:ring-red-500"
                  )}
                >
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <label htmlFor="swap-pay">You pay</label>
                    <button
                      type="button"
                      onClick={() => setAmount(String(Number(held[from].toFixed(6))))}
                      className="relative rounded-sm font-medium text-foreground outline-none after:absolute after:-inset-2 hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Use all {amountOf(held[from])}
                    </button>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      id="swap-pay"
                      inputMode="decimal"
                      autoComplete="off"
                      placeholder="0"
                      value={amount}
                      aria-invalid={short}
                      aria-describedby="swap-note"
                      onChange={(event) => /^\d*[.,]?\d*$/.test(event.target.value) && setAmount(event.target.value)}
                      className="min-w-0 flex-1 bg-transparent text-2xl leading-8 font-semibold tracking-[-0.02em] tabular-nums outline-none placeholder:text-muted-foreground/60"
                    />
                    <MenuSelect
                      label="Pay with"
                      align="end"
                      options={codes}
                      value={from}
                      onValueChange={(code) => {
                        if (code === to) setTo(from)
                        setFrom(code)
                      }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground tabular-nums">{money(pay * find(from).price)}</p>
                </div>
                <div className="relative z-10 -my-2.5 flex justify-center">
                  <SwankButton
                    size="icon-sm"
                    aria-label="Switch coins"
                    className="rounded-full bg-card"
                    onClick={() => {
                      setAmount(pay ? String(Number(get.toPrecision(5))) : "")
                      setFrom(to)
                      setTo(from)
                    }}
                  >
                    <ArrowUpDown />
                  </SwankButton>
                </div>
                <div className="rounded-xl bg-muted/50 p-3 ring-1 ring-border/70 ring-inset">
                  <p className="text-xs text-muted-foreground">You get about</p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <output className="min-w-0 flex-1 truncate text-2xl leading-8 font-semibold tracking-[-0.02em] tabular-nums">{amountOf(get)}</output>
                    <MenuSelect
                      label="Get"
                      align="end"
                      options={codes}
                      value={to}
                      onValueChange={(code) => {
                        if (code === from) setFrom(to)
                        setTo(code)
                      }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                    1 {from} is {amountOf(find(from).price / find(to).price)} {to}
                  </p>
                </div>
              </div>
              <p id="swap-note" role="status" className={cn("my-3 text-xs", short ? "text-red-700 dark:text-red-400" : "text-muted-foreground")}>
                {short ? `You only have ${amountOf(held[from])} ${from}.` : "Includes a 0.4% fee."}
              </p>
              <SwankButton type="submit" variant="primary" size="lg" className="mt-auto w-full" disabled={!pay || short}>
                Review swap
              </SwankButton>
            </form>
          </Panel>
          <Panel className="overflow-hidden lg:col-span-2">
            <PanelHeader title="Your coins" description="Pick one to see its price" className="pb-3" />
            <div role="img" aria-label={coins.map((item) => `${item.name} ${Math.round((worth(item) / total) * 100)}%`).join(", ")} className="flex h-2 gap-0.5 px-4">
              {coins.map((item) => (
                <span
                  key={item.code}
                  className={cn("transition-[flex-grow,opacity] duration-300 first:rounded-l-full last:rounded-r-full motion-reduce:transition-none", item.tint, coin && coin !== item && "opacity-30")}
                  style={{ flexGrow: worth(item) / total }}
                />
              ))}
            </div>
            <table className="mt-3 w-full border-separate border-spacing-0 text-left text-[13px]">
              <thead className="text-xs text-muted-foreground max-sm:sr-only">
                <tr className="*:border-b *:border-border/70">
                  {heading("Coin", "name", "pl-4")}
                  {heading("Price", "price", "text-right")}
                  {heading("24 h", "change", "text-right")}
                  <th scope="col" className="px-3 font-medium">
                    This month
                  </th>
                  {heading("Worth", "worth", "pr-4 text-right")}
                </tr>
              </thead>
              <tbody>
                {rows.map((item) => (
                  <tr
                    key={item.code}
                    onClick={() => pick(item.code)}
                    className={cn("cursor-pointer transition-colors *:border-b *:border-border/60 last:*:border-0 hover:bg-muted/40", picked === item.code && "bg-muted/70")}
                  >
                    <td className="h-15 pl-4">
                      <span className="flex items-center gap-3">
                        <CoinMark coin={item} />
                        <span>
                          <button
                            type="button"
                            aria-pressed={picked === item.code}
                            className="block rounded-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {item.name}
                          </button>
                          <span className="block text-xs text-muted-foreground tabular-nums">{Math.round((worth(item) / total) * 100)}% of your coins</span>
                        </span>
                      </span>
                    </td>
                    <td className="px-3 text-right tabular-nums max-sm:hidden">{money(item.price)}</td>
                    <td className="px-3 text-right max-sm:hidden">
                      <Change value={item.change} />
                    </td>
                    <td className="px-3 max-sm:hidden">
                      <Sparkline
                        values={history(item, "1M")}
                        className={cn("h-7 w-20", history(item, "1M")[0] <= item.price ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400")}
                      />
                    </td>
                    <td className="pr-4 pl-3 text-right tabular-nums">
                      <span className="block font-medium">{money(worth(item))}</span>
                      <span className="block text-xs text-muted-foreground">
                        {amountOf(held[item.code])} {item.code}
                        <Change value={item.change} className="ml-2 sm:hidden" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
          <Panel className="max-lg:order-2">
            <PanelHeader title="Activity" className="pb-1" />
            <ul className="px-4 pb-2 text-[13px]">
              {activity.slice(0, 6).map((entry) => (
                <li key={entry.id} className="flex items-center gap-3 border-t border-border/60 py-2.5 first:border-0">
                  <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground [&_svg]:size-4">
                    {entry.kind === "swap" ? <ArrowLeftRight /> : <CirclePlus />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{entry.title}</span>
                    <span className="block text-xs text-muted-foreground">{entry.when}</span>
                  </span>
                  <span className="tabular-nums">{entry.value}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      )}
      <Dialog
        open={review}
        onOpenChange={setReview}
        title={`Swap ${from} for ${to}?`}
        footer={
          <>
            <SwankButton onClick={() => setReview(false)}>Cancel</SwankButton>
            <SwankButton variant="primary" onClick={swap}>
              Swap now
            </SwankButton>
          </>
        }
      >
        <dl className="divide-y divide-border/70">
          {[
            ["You pay", `${amountOf(pay)} ${from}`, money(pay * find(from).price)],
            ["You get", `${amountOf(get)} ${to}`, money(get * find(to).price)],
            ["Fee, 0.4%", money(pay * find(from).price * fee), ""],
          ].map(([term, value, detail]) => (
            <div key={term} className="flex items-center justify-between py-3">
              <dt className="text-muted-foreground">{term}</dt>
              <dd className="text-right tabular-nums">
                <span className="block font-medium">{value}</span>
                {detail && <span className="block text-xs text-muted-foreground">{detail}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </Dialog>
      <Toaster />
    </AppShell>
  )
}
