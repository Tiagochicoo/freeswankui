"use client"

import * as React from "react"
import {
  ArrowLeftRight,
  BookOpen,
  Calendar,
  ChartColumn,
  Check,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CircleDashed,
  CreditCard,
  Croissant,
  FileText,
  House,
  Inbox,
  ListChecks,
  PartyPopper,
  Paperclip,
  Plug,
  Plus,
  Receipt,
  Settings,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Users,
  Wheat,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { AvatarStack } from "@/components/swank/avatar"
import { BarChart } from "@/components/swank/bar-chart"
import { SwankButton } from "@/components/swank/button"
import { ChatMessage } from "@/components/swank/chat-message"
import { Dialog } from "@/components/swank/dialog"
import { EmptyState } from "@/components/swank/empty-state"
import { MenuSelect } from "@/components/swank/menu-select"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { ComposerFile, PromptComposer } from "@/components/swank/prompt-composer"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Select } from "@/components/swank/select"
import { StatCard, StatGroup } from "@/components/swank/stat-card"
import { Badge } from "@/components/swank/badge"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { TickProgress } from "@/components/swank/tick-progress"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

const sections: NavSection[] = [
  {
    label: "Books",
    items: [
      { label: "Overview", icon: House },
      { label: "Inbox", icon: Inbox, badge: 4 },
      { label: "Transactions", icon: ArrowLeftRight },
      { label: "Receipts", icon: Receipt },
    ],
  },
  {
    label: "Reporting",
    items: [
      { label: "Month close", icon: ListChecks },
      { label: "Reports", icon: ChartColumn, items: [{ label: "Profit and loss" }, { label: "Balance sheet" }, { label: "Cash flow" }] },
      { label: "Journal", icon: BookOpen },
      { label: "Invoices", icon: FileText, badge: <Badge tone="blue">New</Badge> },
    ],
  },
  {
    label: "Workspace",
    items: [
      { label: "Team", icon: Users },
      { label: "Settings", icon: Settings },
    ],
  },
]

const months = [
  { label: "Jan", primary: 61200, secondary: 48900 },
  { label: "Feb", primary: 58400, secondary: 50100 },
  { label: "Mar", primary: 66900, secondary: 52300 },
  { label: "Apr", primary: 71500, secondary: 55800 },
  { label: "May", primary: 69800, secondary: 57200 },
  { label: "Jun", primary: 77300, secondary: 58600 },
  { label: "Jul", primary: 82100, secondary: 63400 },
  { label: "Aug", primary: 79600, secondary: 64900 },
  { label: "Sep", primary: 74200, secondary: 60700 },
  { label: "Oct", primary: 80900, secondary: 62100 },
  { label: "Nov", primary: 85400, secondary: 66300 },
  { label: "Dec", primary: 94750, secondary: 70120 },
]

type Transaction = { name: string; date: string; category: string; amount: number; icon: LucideIcon }

const firstTransactions: Transaction[] = [
  { name: "Card sales", date: "Dec 28", category: "Shop", amount: 5318.4, icon: CreditCard },
  { name: "Northfield Mill", date: "Dec 27", category: "Ingredients", amount: -1846.2, icon: Wheat },
  { name: "Oven repair", date: "Dec 26", category: "Equipment", amount: -640, icon: Wrench },
  { name: "Catering deposit", date: "Dec 24", category: "Events", amount: 2200, icon: PartyPopper },
  { name: "City Power", date: "Dec 23", category: "Utilities", amount: -418.75, icon: Plug },
]

/** What the assistant asks for. Each one clears a transaction. */
const questions = [
  { transaction: "Oven repair", title: "Add the oven repair receipt", detail: "$640.00 on the business card", icon: Receipt },
  { transaction: "City Power", title: "Categorize City Power", detail: "$418.75, probably Utilities", icon: Plug },
]

const categories: Record<string, LucideIcon> = { Shop: CreditCard, Ingredients: Wheat, Equipment: Wrench, Events: PartyPopper, Utilities: Plug }
const plans = [
  { name: "Free", price: "$0", detail: "300 transactions a month, one person" },
  { name: "Counter", price: "$19", detail: "3,000 transactions, five people, receipt scanning" },
  { name: "Chain", price: "$49", detail: "No limits, several shops, an accountant seat" },
]

const ranges = ["3M", "6M", "1Y"] as const
const periods = ["December 2026", "November 2026", "October 2026"] as const
const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" })
const short = (value: number) => (value ? `$${(value / 1000).toFixed(value % 1000 ? 1 : 0)}k` : "$0")

/** Mutes the cents so the whole amount reads first. */
function Amount({ children }: { children: string }) {
  const [whole, cents] = children.split(/(?=\.\d+$)/)
  return (
    <>
      {whole}
      <span className="text-muted-foreground/70">{cents}</span>
    </>
  )
}

export function FinanceOverview() {
  const [active, setActive] = React.useState("Overview")
  const [range, setRange] = React.useState<(typeof ranges)[number]>("1Y")
  const [period, setPeriod] = React.useState<(typeof periods)[number]>(periods[0])
  const [filter, setFilter] = React.useState<"all" | "review">("all")
  const [answered, setAnswered] = React.useState<string[]>([])
  const [assistant, setAssistant] = React.useState(true)
  const [transactions, setTransactions] = React.useState(firstTransactions)
  const [entry, setEntry] = React.useState<{ name: string; amount: string; kind: "Money in" | "Money out"; category: string }>()
  const [plan, setPlan] = React.useState("Free")
  const [choosing, setChoosing] = React.useState<string>()
  const amount = Number(entry?.amount.replace(/[$,\s]/g, ""))
  const badAmount = Boolean(entry?.amount) && !(amount > 0)
  const booked = 214 + transactions.length - firstTransactions.length
  const save = () => {
    if (!entry?.name.trim() || !(amount > 0)) return
    const fresh: Transaction = {
      name: entry.name.trim(),
      date: "Today",
      category: entry.category,
      amount: entry.kind === "Money in" ? amount : -amount,
      icon: categories[entry.category],
    }
    setTransactions([fresh, ...transactions])
    setFilter("all")
    setEntry(undefined)
    toast(`${fresh.name} is booked`, { tone: "success", action: { label: "Undo", onClick: () => setTransactions(transactions) } })
  }
  const [sheet, setSheet] = React.useState(false)

  const open = questions.filter((q) => !answered.includes(q.transaction))
  const needsReview = (name: string) => open.some((q) => q.transaction === name)
  const toggle = (name: string) => setAnswered(answered.includes(name) ? answered.filter((a) => a !== name) : [...answered, name])
  const accounts = [
    { label: "Main account", state: "Matched", done: true },
    { label: "Business card", state: needsReview("Oven repair") ? "$640.00 open" : "Matched", done: !needsReview("Oven repair") },
    { label: "Utilities", state: needsReview("City Power") ? "1 to sort" : "Matched", done: !needsReview("City Power") },
    { label: "Payroll", state: "Matched", done: true },
    { label: "Sales tax", state: "Not started", done: false, waiting: true },
  ]
  const matched = accounts.filter((a) => a.done).length

  const end = months.length - periods.indexOf(period)
  const current = months[end - 1]
  const previous = months[end - 2]
  const data = months.slice(Math.max(0, end - { "3M": 3, "6M": 6, "1Y": 12 }[range]), end)
  const net = data.reduce((sum, d) => sum + d.primary - (d.secondary ?? 0), 0)
  const change = (now: number, before: number) => Number(((now / before - 1) * 100).toFixed(1))
  const cash = (count: number) => months.slice(0, count).reduce((sum, d) => sum + d.primary - d.secondary, 42000)
  const rows = transactions.filter((t) => filter === "all" || needsReview(t.name))

  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Rye Street Bakery", mark: <Croissant />, plan, tint: "bg-orange-600" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Carla Pinto", detail: "Owner" }}
          footer={
            <Panel className="p-3">
              <div className="flex items-baseline justify-between text-[13px]">
                <span className="font-medium">Transactions</span>
                <span className="text-xs text-muted-foreground tabular-nums">{booked} of {plan === "Free" ? "300" : plan === "Counter" ? "3,000" : "any"}</span>
              </div>
              <TickProgress value={Math.round((booked / (plan === "Free" ? 300 : 3000)) * 100)} label="Transactions used this month" ticks={30} className="my-2.5 h-3" />
              <SwankButton size="sm" variant="secondary" className="w-full" onClick={() => setChoosing(plan)}>
                See plans
              </SwankButton>
            </Panel>
          }
        />
      }
      title={<Breadcrumb items={["Rye Street Bakery", active]} />}
      actions={
        <>
          <AvatarStack names={["Carla Pinto", "Marco Silva", "Leela Varma", "Tom Reed"]} max={2} className="mr-1 max-sm:hidden" />
          <SwankButton onClick={() => setEntry({ name: "", amount: "", kind: "Money out", category: "Ingredients" })}>
            <Plus />
            New entry
          </SwankButton>
          {!assistant && (
            <SwankButton
              variant="ghost"
              size="icon"
              aria-label="Open the assistant"
              onClick={() => {
                setAssistant(true)
                setSheet(true)
              }}
            >
              <Sparkles />
            </SwankButton>
          )}
          <ThemeToggle className="max-sm:hidden" />
        </>
      }
      asideLabel="Assistant"
      asideOpen={sheet}
      onAsideOpenChange={setSheet}
      aside={assistant && <Assistant answered={answered} onToggle={toggle} onClose={() => setAssistant(false)} />}
    >
      {active !== "Overview" && (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<House />}
            title={`${active} goes here`}
            description="This screen shows the overview. Put your own page behind this link."
            action={<SwankButton onClick={() => setActive("Overview")}>Back to the overview</SwankButton>}
          />
        </div>
      )}
      <div className={cn("mx-auto max-w-5xl space-y-4 p-4 sm:p-6", active !== "Overview" && "hidden")}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-[22px] leading-7 font-medium tracking-[-0.03em]">Good morning, Carla</h1>
            <p className="mt-0.5 text-[13px] text-muted-foreground">
              {open.length
                ? `${open.length} ${open.length > 1 ? "transactions need" : "transaction needs"} a look before you close the month.`
                : "Every transaction is sorted. You can close the month soon."}
            </p>
          </div>
          <MenuSelect
            label="Period"
            icon={<Calendar className="text-muted-foreground" />}
            options={periods}
            value={period}
            onValueChange={setPeriod}
            align="end"
          />
        </div>

        <StatGroup>
          <StatCard
            label="Cash on hand"
            value={money(cash(end))}
            change={change(cash(end), cash(end - 1))}
            comparison={`vs. ${previous.label}`}
            trend={months.slice(0, end).map((_, i) => cash(i + 1))}
          />
          <StatCard
            label="Money in"
            value={money(current.primary)}
            change={change(current.primary, previous.primary)}
            comparison={`vs. ${previous.label}`}
            trend={months.slice(0, end).map((d) => d.primary)}
          />
          <StatCard
            label="Money out"
            value={money(current.secondary)}
            change={change(current.secondary, previous.secondary)}
            comparison={`vs. ${previous.label}`}
            trend={months.slice(0, end).map((d) => d.secondary)}
            invert
          />
        </StatGroup>

        <Panel>
          <PanelHeader
            title="Cash flow"
            description="Money in and out, by month"
            action={<SegmentedControl label="Range" options={ranges} value={range} onValueChange={setRange} />}
          />
          <div className="px-4 pb-4">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
              <p className="text-[26px] leading-8 font-medium tracking-[-0.03em] tabular-nums">
                +<Amount>{money(net)}</Amount>{" "}
                <span className="ml-1 text-[13px] font-normal tracking-normal text-muted-foreground">net over {data.length} months</span>
              </p>
              <div aria-hidden className="flex gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-brand-600 dark:bg-brand-500" />
                  Money in <span className="font-medium text-foreground tabular-nums">{short(current.primary)}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-foreground/30" />
                  Money out <span className="font-medium text-foreground tabular-nums">{short(current.secondary)}</span>
                </span>
              </div>
            </div>
            <BarChart title="Cash flow by month" data={data} primaryLabel="Money in" secondaryLabel="Money out" format={short} />
          </div>
        </Panel>

        <div className="grid gap-4 md:grid-cols-5">
          <Panel className="md:col-span-3">
            <PanelHeader
              title="Latest transactions"
              description={`${booked} booked in December`}
              action={
                <SegmentedControl
                  label="Show"
                  options={[
                    { value: "all", label: "All" },
                    {
                      value: "review",
                      label: (
                        <>
                          To review <span className="text-muted-foreground tabular-nums">{open.length}</span>
                        </>
                      ),
                    },
                  ]}
                  value={filter}
                  onValueChange={setFilter}
                />
              }
            />
            <ul className="divide-y divide-border/70 border-t border-border/70">
              {rows.map((t) => (
                <li key={t.name + t.date} className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-muted/40">
                  <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <t.icon className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-medium">{t.name}</div>
                    <div className="truncate text-xs text-muted-foreground">
                      {t.date} · {t.category}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={cn("text-[13px] font-medium tabular-nums", t.amount > 0 && "text-emerald-700 dark:text-emerald-400")}>
                      {t.amount > 0 ? "+" : "−"}
                      {money(Math.abs(t.amount))}
                    </div>
                    <div className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
                      <span aria-hidden className={cn("size-1.5 rounded-full", needsReview(t.name) ? "bg-amber-500" : "bg-emerald-500")} />
                      {needsReview(t.name) ? (
                        <button
                          type="button"
                          onClick={() => {
                            toggle(t.name)
                            toast(`${t.name} is sorted`, { tone: "success", action: { label: "Undo", onClick: () => setAnswered(answered) } })
                          }}
                          className="relative rounded-sm font-medium text-amber-800 underline decoration-amber-600/40 underline-offset-3 outline-none after:absolute after:-inset-2 hover:decoration-current focus-visible:ring-2 focus-visible:ring-ring dark:text-amber-400"
                        >
                          Review
                        </button>
                      ) : (
                        "Booked"
                      )}
                    </div>
                  </div>
                </li>
              ))}
              {rows.length === 0 && <li className="px-4 py-10 text-center text-[13px] text-muted-foreground">Nothing left to review.</li>}
            </ul>
          </Panel>
          <Panel className="md:col-span-2">
            <PanelHeader title="Month close" description="Due January 5" />
            <div className="px-4 pb-4">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="text-[26px] leading-8 font-medium tracking-[-0.03em] tabular-nums">
                  {(matched / accounts.length) * 100}
                  <span className="text-muted-foreground/70">%</span>
                </span>
                <span className="text-xs text-muted-foreground">
                  {matched} of {accounts.length} matched
                </span>
              </div>
              <TickProgress value={(matched / accounts.length) * 100} label="Month close progress" />
              <ul className="mt-4 space-y-3">
                {accounts.map((account) => {
                  const Icon = account.done ? CircleCheck : account.waiting ? CircleDashed : CircleAlert
                  return (
                    <li key={account.label} className="flex items-center gap-2.5 text-[13px]">
                      <Icon
                        aria-hidden
                        className={cn(
                          "size-4",
                          account.done
                            ? "text-emerald-600 dark:text-emerald-400"
                            : account.waiting
                              ? "text-muted-foreground/60"
                              : "text-amber-600 dark:text-amber-400"
                        )}
                      />
                      {account.label}
                      <span
                        className={cn(
                          "ml-auto",
                          account.done || account.waiting ? "text-muted-foreground" : "font-medium text-amber-800 dark:text-amber-400"
                        )}
                      >
                        {account.state}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </Panel>
        </div>
      </div>
      <Dialog
        open={Boolean(entry)}
        onOpenChange={(value) => !value && setEntry(undefined)}
        title="New entry"
        footer={
          <>
            <SwankButton onClick={() => setEntry(undefined)}>Cancel</SwankButton>
            <SwankButton variant="primary" disabled={!entry?.name.trim() || !(amount > 0)} onClick={save}>
              Book it
            </SwankButton>
          </>
        }
      >
        {entry && (
          <div className="space-y-4">
            <SegmentedControl
              label="Direction"
              options={["Money out", "Money in"]}
              value={entry.kind}
              onValueChange={(kind) => setEntry({ ...entry, kind })}
              className="flex w-full [&>label]:flex-1"
            />
            <TextField label="Who or what" value={entry.name} onValueChange={(name) => setEntry({ ...entry, name })} />
            <TextField
              label="Amount"
              prefix="$"
              inputMode="decimal"
              value={entry.amount}
              onValueChange={(value) => setEntry({ ...entry, amount: value })}
              error={badAmount ? "Write a number above 0." : undefined}
            />
            <Select
              label="Category"
              value={entry.category}
              onValueChange={(category) => setEntry({ ...entry, category })}
              options={Object.entries(categories).map(([name, Icon]) => ({ value: name, label: name, icon: <Icon /> }))}
            />
          </div>
        )}
      </Dialog>
      <Dialog
        open={choosing !== undefined}
        onOpenChange={(value) => !value && setChoosing(undefined)}
        title="Plans"
        description="Change or stop whenever you like."
        footer={
          <>
            <SwankButton onClick={() => setChoosing(undefined)}>Cancel</SwankButton>
            <SwankButton
              variant="primary"
              disabled={choosing === plan}
              onClick={() => {
                setPlan(choosing!)
                setChoosing(undefined)
                toast(`You are on ${choosing} now`, { tone: "success" })
              }}
            >
              {choosing === plan ? "Your plan" : `Switch to ${choosing}`}
            </SwankButton>
          </>
        }
      >
        <div role="radiogroup" aria-label="Plan" className="space-y-2">
          {plans.map((item) => (
            <label
              key={item.name}
              className="flex cursor-pointer items-center gap-4 rounded-xl p-3.5 ring-1 ring-border transition-shadow hover:bg-muted/40 has-checked:ring-2 has-checked:ring-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ring"
            >
              <input type="radio" name="plan" className="sr-only" checked={choosing === item.name} onChange={() => setChoosing(item.name)} />
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{item.name}</span>
                <span className="block text-muted-foreground">{item.detail}</span>
              </span>
              <span className="text-right">
                <span className="block text-base font-semibold tabular-nums">{item.price}</span>
                <span className="block text-xs text-muted-foreground">a month</span>
              </span>
            </label>
          ))}
        </div>
      </Dialog>
      <Toaster />
    </AppShell>
  )
}

function Assistant({ answered, onToggle, onClose }: { answered: string[]; onToggle: (transaction: string) => void; onClose?: () => void }) {
  const [messages, setMessages] = React.useState<string[]>([])
  const [files, setFiles] = React.useState<string[]>([])
  const picker = React.useRef<HTMLInputElement>(null)
  const attach = (list: Iterable<File>) => setFiles((old) => [...new Set([...old, ...[...list].map((file) => file.name)])])
  const [vote, setVote] = React.useState<"up" | "down">()
  return (
    <div className="flex h-full flex-col">
      {onClose && (
        <div className="flex h-13 shrink-0 items-center gap-2.5 border-b border-border/70 pr-2.5 pl-4">
          <span aria-hidden className="flex size-7 items-center justify-center rounded-lg bg-brand-600 text-white">
            <Sparkles className="size-3.5" />
          </span>
          <div className="mr-auto leading-4">
            <div className="text-[13px] font-medium">Ask your books</div>
            <div className="text-xs text-muted-foreground">Synced 2 min ago</div>
          </div>
          <SwankButton variant="ghost" size="icon-sm" aria-label="Close the assistant" onClick={onClose}>
            <X />
          </SwankButton>
        </div>
      )}
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4">
        <ChatMessage from="user" className="text-[13px] leading-5">
          What is left before I can close December?
        </ChatMessage>
        <ChatMessage
          from="assistant"
          className="text-[13px] leading-5"
          copyText="Two things. The oven repair has no receipt yet, and the power bill needs a category. After that, only sales tax is left."
          actions={
            <>
              <SwankButton
                variant="ghost"
                size="icon-sm"
                aria-label="Good answer"
                aria-pressed={vote === "up"}
                className="aria-pressed:text-foreground"
                onClick={() => setVote("up")}
              >
                <ThumbsUp />
              </SwankButton>
              <SwankButton
                variant="ghost"
                size="icon-sm"
                aria-label="Bad answer"
                aria-pressed={vote === "down"}
                className="aria-pressed:text-foreground"
                onClick={() => setVote("down")}
              >
                <ThumbsDown />
              </SwankButton>
            </>
          }
        >
          <p>Two things. The oven repair has no receipt yet, and the power bill needs a category. After that, only sales tax is left.</p>
          <div>
            <div className="mb-2 flex items-baseline justify-between">
              <span className="font-medium">Next steps</span>
              <span role="status" className="text-xs text-muted-foreground tabular-nums">
                {answered.length} of {questions.length} done
              </span>
            </div>
            <ul className="divide-y divide-border/70 overflow-hidden rounded-xl bg-card shadow-xs ring-1 ring-border/70">
              {questions.map((q) => {
                const done = answered.includes(q.transaction)
                const Icon = done ? Check : q.icon
                return (
                  <li key={q.transaction}>
                    <button
                      type="button"
                      aria-pressed={done}
                      onClick={() => onToggle(q.transaction)}
                      className="group flex w-full items-center gap-3 p-3 text-left outline-none transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-lg",
                          done ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400" : "bg-muted text-muted-foreground"
                        )}
                      >
                        <Icon className="size-3.5" />
                      </span>
                      <span className="min-w-0 flex-1 leading-[18px]">
                        <span className={cn("block truncate font-medium", done && "text-muted-foreground line-through")}>{q.title}</span>
                        <span className="block truncate text-xs text-muted-foreground">{done ? "Done. Click to undo" : q.detail}</span>
                      </span>
                      {!done && (
                        <ChevronRight
                          aria-hidden
                          className="size-3.5 text-muted-foreground transition-[translate] group-hover:translate-x-0.5 motion-reduce:transition-none"
                        />
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </ChatMessage>
        {messages.map((message, i) => (
          <React.Fragment key={i}>
            <ChatMessage from="user" className="text-[13px] leading-5">
              {message}
            </ChatMessage>
            <ChatMessage from="assistant" className="text-[13px] leading-5">
              <p>This is a demo reply. Connect your own model in the send handler.</p>
            </ChatMessage>
          </React.Fragment>
        ))}
      </div>
      <div className="p-3">
        {messages.length === 0 && (
          <SwankButton size="sm" className="mb-2 rounded-full" onClick={() => setMessages(["Why did ingredients cost more?"])}>
            Why did ingredients cost more?
          </SwankButton>
        )}
        <PromptComposer
          placeholder="Ask a question"
          onSend={(text) => {
            setMessages([...messages, files.length ? `${text} (${files.join(", ")})` : text])
            setFiles([])
          }}
          onFiles={attach}
          attachments={
            files.length > 0 && files.map((name) => <ComposerFile key={name} name={name} onRemove={() => setFiles(files.filter((file) => file !== name))} />)
          }
          tools={
            <>
              <input
                ref={picker}
                type="file"
                multiple
                hidden
                onChange={(event) => {
                  attach(event.target.files ?? [])
                  event.target.value = ""
                }}
              />
              <SwankButton variant="ghost" size="icon" aria-label="Attach a file" onClick={() => picker.current?.click()}>
                <Paperclip />
              </SwankButton>
            </>
          }
        />
        <p className="pt-2 text-center text-[11px] text-muted-foreground">Answers can be wrong. Check them before you file.</p>
      </div>
    </div>
  )
}
