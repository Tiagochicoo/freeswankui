"use client"

import * as React from "react"
import {
  Archive,
  ArrowLeft,
  ChartLine,
  Check,
  Headset,
  InboxIcon,
  Package,
  RotateCcw,
  Search,
  Settings,
  StickyNote,
  UserRound,
  Users,
  Zap,
} from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { EmptyState } from "@/components/swank/empty-state"
import { fieldClass } from "@/components/swank/form-field"
import { IconButton } from "@/components/swank/icon-button"
import { MenuSelect } from "@/components/swank/menu-select"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { TagInput } from "@/components/swank/tag-input"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Mail = { id: string; from: string; at: string; text: string; kind: "customer" | "team" | "note" }
type Ticket = {
  id: string
  who: string
  company: string
  plan: string
  subject: string
  owner?: string
  state: "Open" | "Waiting" | "Closed"
  when: string
  unread: boolean
  channel: "Email" | "Chat"
  tags: string[]
  mails: Mail[]
  spent: number
  since: string
}
const me = "Mina Okoye"
const team = [me, "Tom Reed", "Ana Beck"]
const mail = (from: string, at: string, text: string, kind: Mail["kind"] = "customer"): Mail => ({ id: `${from}${at}`, from, at, text, kind })
const first: Ticket[] = [
  {
    id: "1",
    who: "Julia Stone",
    company: "Northfield Cafe",
    plan: "Business",
    subject: "Order arrived with two broken mugs",
    owner: me,
    state: "Open",
    when: "4m",
    unread: true,
    channel: "Email",
    tags: ["Shipping", "Refund"],
    spent: 4820,
    since: "March 2024",
    mails: [
      mail(
        "Julia Stone",
        "9:12",
        "Hi there,\n\nour order came this morning and two of the twelve mugs are broken. The box itself looks fine. We open on Saturday, so we would love to have the full set by then.\n\nThanks,\nJulia"
      ),
      mail("Tom Reed", "9:20", "The warehouse has 40 of these. Express gets there on Friday.", "note"),
      mail("Julia Stone", "9:31", "I just found a third one with a crack in the handle. Sorry for the extra message!"),
    ],
  },
  {
    id: "2",
    who: "Ryo Tanabe",
    company: "Tanabe Ceramics",
    plan: "Starter",
    subject: "Can I change the billing address?",
    state: "Open",
    when: "18m",
    unread: true,
    channel: "Chat",
    tags: ["Billing"],
    spent: 960,
    since: "July 2025",
    mails: [mail("Ryo Tanabe", "9:01", "Hello! We moved to a new studio. How do I change the address on my invoices? The old one still shows up.")],
  },
  {
    id: "3",
    who: "Leela Varma",
    company: "Studio Varma",
    plan: "Business",
    subject: "Wholesale prices for 2027",
    owner: "Tom Reed",
    state: "Waiting",
    when: "1h",
    unread: false,
    channel: "Email",
    tags: ["Sales"],
    spent: 12400,
    since: "January 2023",
    mails: [
      mail("Leela Varma", "8:14", "Do you have the new price list yet? We are planning the spring range."),
      mail("Tom Reed", "8:40", "Hi Leela, it is out on January 8. I will send it to you first thing that day.", "team"),
    ],
  },
  {
    id: "4",
    who: "Idris Kaplan",
    company: "Cedar Works",
    plan: "Starter",
    subject: "The discount code does not work",
    state: "Open",
    when: "2h",
    unread: false,
    channel: "Chat",
    tags: ["Checkout"],
    spent: 210,
    since: "Today",
    mails: [mail("Idris Kaplan", "7:22", "WINTER10 says it is not valid, but your email came yesterday?")],
  },
  {
    id: "5",
    who: "Romy Keller",
    company: "Fox Freight",
    plan: "Business",
    subject: "Thank you for the quick help",
    owner: me,
    state: "Closed",
    when: "1d",
    unread: false,
    channel: "Email",
    tags: [],
    spent: 7300,
    since: "May 2024",
    mails: [mail("Romy Keller", "Yesterday", "Everything arrived in time. You saved our event!")],
  },
]
const saved = [
  {
    name: "Send a replacement",
    text: "I am sorry about that. A replacement is on its way today and should reach you by Friday. You can keep or recycle the damaged pieces.",
  },
  { name: "Ask for a photo", text: "Could you send a quick photo of the damage? It helps us pack the next box better." },
  { name: "Change an address", text: "You can change it under Settings, then Billing. New invoices use the new address right away." },
]
const queues = ["Mine", "Unassigned", "All"] as const

export function TeamInbox() {
  const [tickets, setTickets] = React.useState(first)
  const [queue, setQueue] = React.useState<(typeof queues)[number]>("All")
  const [part, setPart] = React.useState("Inbox")
  const [closed, setClosed] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [open, setOpen] = React.useState("1")
  const [reading, setReading] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const [mode, setMode] = React.useState<"Reply" | "Note">("Reply")
  const end = React.useRef<HTMLDivElement>(null)
  const inQueue = (ticket: Ticket, name: string) =>
    (ticket.state === "Closed") === closed && (name === "All" || (name === "Mine" ? ticket.owner === me : !ticket.owner))
  const list = tickets.filter(
    (ticket) => inQueue(ticket, queue) && `${ticket.who} ${ticket.company} ${ticket.subject}`.toLowerCase().includes(query.trim().toLowerCase())
  )
  const current = tickets.find((ticket) => ticket.id === open)!
  const patch = (change: Partial<Ticket>) => setTickets((old) => old.map((ticket) => (ticket.id === open ? { ...ticket, ...change } : ticket)))
  const show = (id: string) => {
    setOpen(id)
    setReading(true)
    setDraft("")
    setTickets((old) => old.map((ticket) => (ticket.id === id ? { ...ticket, unread: false } : ticket)))
  }
  const send = (close?: boolean) => {
    if (!draft.trim()) return
    patch({
      mails: [...current.mails, { id: crypto.randomUUID(), from: me, at: "Just now", text: draft.trim(), kind: mode === "Note" ? "note" : "team" }],
      ...(mode === "Reply" && { state: close ? "Closed" : "Waiting", owner: current.owner ?? me, when: "now" }),
    })
    setDraft("")
    if (mode === "Reply") toast(close ? "Sent and closed" : "Reply sent", { tone: "success", description: `To ${current.who}` })
    requestAnimationFrame(() => {
      end.current?.scrollIntoView({ block: "end" })
    })
  }
  return (
    <div className="flex h-dvh overflow-hidden bg-background text-[13px] text-foreground">
      <nav aria-label="Main" className="flex w-13 shrink-0 flex-col items-center gap-1 border-r border-border/70 bg-sidebar py-3 max-sm:hidden">
        <span aria-hidden className="mb-3 flex size-8 items-center justify-center rounded-[10px] bg-teal-600 text-white">
          <Headset className="size-4" />
        </span>
        <IconButton label="Inbox" pressed={part === "Inbox"} onClick={() => setPart("Inbox")}>
          <InboxIcon />
        </IconButton>
        <IconButton label="Customers" pressed={part === "Customers"} onClick={() => setPart("Customers")}>
          <Users />
        </IconButton>
        <IconButton label="Reports" pressed={part === "Reports"} onClick={() => setPart("Reports")}>
          <ChartLine />
        </IconButton>
        <IconButton label="Settings" pressed={part === "Settings"} onClick={() => setPart("Settings")}>
          <Settings />
        </IconButton>
        <ThemeToggle className="mt-auto" />
        <SwankAvatar name={me} status="online" className="mt-1" />
      </nav>
      {part !== "Inbox" ? (
        <main className="flex flex-1 items-center justify-center">
          <EmptyState
            icon={<InboxIcon />}
            title={`${part} goes here`}
            description="This screen shows the inbox. Put your own page behind this link."
            action={
              <SwankButton size="sm" onClick={() => setPart("Inbox")}>
                Back to the inbox
              </SwankButton>
            }
          />
        </main>
      ) : (
        <>
          <section
            aria-label="Conversations"
            className={cn("flex w-80 shrink-0 flex-col border-r border-border/70 max-md:w-full max-md:flex-1", reading && "max-md:hidden")}
          >
            <header className="space-y-3 p-3">
              <div className="flex h-7 items-center justify-between px-1">
                <h1 className="text-base font-semibold tracking-[-0.02em]">Inbox</h1>
                <SwankButton size="sm" variant="ghost" aria-pressed={closed} onClick={() => setClosed(!closed)}>
                  <Archive />
                  {closed ? "Show open" : "Show closed"}
                </SwankButton>
              </div>
              <label className={cn(fieldClass, "min-h-8")}>
                <Search aria-hidden className="size-3.5 text-muted-foreground" />
                <input
                  aria-label="Search conversations"
                  placeholder="Search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent outline-none"
                />
              </label>
              <SegmentedControl
                label="Queue"
                className="flex w-full *:flex-1"
                value={queue}
                onValueChange={setQueue}
                options={queues.map((name) => ({
                  value: name,
                  label: (
                    <>
                      {name} <span className="text-muted-foreground tabular-nums">{tickets.filter((ticket) => inQueue(ticket, name)).length}</span>
                    </>
                  ),
                }))}
              />
            </header>
            <ul className="min-h-0 flex-1 overflow-y-auto border-t border-border/70">
              {list.map((ticket) => (
                <li key={ticket.id} className="border-b border-border/50">
                  <button
                    type="button"
                    aria-current={ticket.id === open || undefined}
                    onClick={() => show(ticket.id)}
                    className="flex w-full gap-3 px-4 py-3 text-left outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-[current]:bg-foreground/5"
                  >
                    <SwankAvatar name={ticket.who} className="size-8" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline gap-2">
                        <span className={cn("truncate", ticket.unread ? "font-semibold" : "font-medium")}>{ticket.who}</span>
                        <span className="ml-auto text-xs text-muted-foreground tabular-nums">{ticket.when}</span>
                      </span>
                      <span className={cn("block truncate", ticket.unread ? "font-medium" : "text-foreground/80")}>{ticket.subject}</span>
                      <span className="block truncate text-muted-foreground">{ticket.mails.findLast((entry) => entry.kind !== "note")?.text}</span>
                      <span className="mt-1.5 flex items-center gap-1.5">
                        {ticket.state === "Waiting" && <Badge tone="amber">Waiting</Badge>}
                        {ticket.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                        {ticket.unread && <span role="img" aria-label="Unread" className="ml-auto size-2 rounded-full bg-blue-500" />}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
              {list.length === 0 && (
                <li>
                  <EmptyState
                    className="py-16"
                    icon={<InboxIcon />}
                    title="Nothing here"
                    description={query ? "Try a different search." : "You are all caught up."}
                  />
                </li>
              )}
            </ul>
          </section>

          <main className={cn("flex min-w-0 flex-1 flex-col", !reading && "max-md:hidden")}>
            <header className="flex min-h-13 shrink-0 flex-wrap items-center gap-2 border-b border-border/70 px-3 py-2 sm:px-5">
              <IconButton small label="Back to inbox" className="md:hidden" onClick={() => setReading(false)}>
                <ArrowLeft />
              </IconButton>
              <h2 className="min-w-0 flex-1 truncate text-sm font-medium">{current.subject}</h2>
              <MenuSelect
                label="Owner"
                align="end"
                icon={<UserRound />}
                options={["Nobody", ...team]}
                value={current.owner ?? "Nobody"}
                onValueChange={(owner) => patch({ owner: owner === "Nobody" ? undefined : owner })}
              />
              <SwankButton
                onClick={() => {
                  patch({ state: current.state === "Closed" ? "Open" : "Closed" })
                  toast(current.state === "Closed" ? "Conversation reopened" : "Conversation closed", { tone: "success" })
                }}
              >
                {current.state === "Closed" ? <RotateCcw /> : <Check />}
                <span className="max-sm:sr-only">{current.state === "Closed" ? "Reopen" : "Close"}</span>
              </SwankButton>
            </header>
            <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="mx-auto max-w-2xl space-y-5">
                {current.mails.map((entry) =>
                  entry.kind === "note" ? (
                    <div key={entry.id} className="rounded-2xl bg-amber-500/10 p-4 ring-1 ring-amber-500/25">
                      <p className="mb-1 flex items-center gap-2 text-xs text-amber-800 dark:text-amber-300">
                        <StickyNote aria-hidden className="size-3.5" />
                        {entry.from} left a note, {entry.at}. Only your team sees this.
                      </p>
                      <p className="leading-5 whitespace-pre-wrap">{entry.text}</p>
                    </div>
                  ) : (
                    <article key={entry.id} className={cn("flex gap-3", entry.kind === "team" && "flex-row-reverse")}>
                      <SwankAvatar name={entry.from} className="size-8" />
                      <div className={cn("max-w-[85%] rounded-2xl p-4", entry.kind === "team" ? "bg-blue-600 text-white" : "bg-muted/70")}>
                        <p className={cn("mb-1 text-xs", entry.kind === "team" ? "text-white/80" : "text-muted-foreground")}>
                          {entry.from}, {entry.at}
                        </p>
                        <p className="leading-5 whitespace-pre-wrap">{entry.text}</p>
                      </div>
                    </article>
                  )
                )}
                <div ref={end} />
              </div>
            </div>
            <div className="shrink-0 px-3 pb-3 sm:px-6 sm:pb-5">
              <div
                className={cn(
                  "mx-auto max-w-2xl rounded-2xl bg-card shadow-sm ring-1 ring-border transition-colors focus-within:ring-foreground/25",
                  mode === "Note" && "bg-amber-500/10 ring-amber-500/30"
                )}
              >
                <div className="flex items-center gap-2 p-2">
                  <SegmentedControl label="Kind of message" options={["Reply", "Note"]} value={mode} onValueChange={setMode} />
                  <span className="truncate text-xs text-muted-foreground">
                    {mode === "Reply" ? `To ${current.who} by ${current.channel.toLowerCase()}` : "Only your team sees notes"}
                  </span>
                </div>
                <textarea
                  aria-label={mode}
                  rows={3}
                  placeholder={mode === "Reply" ? "Write a reply" : "Leave a note for the team"}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) send()
                  }}
                  className="block max-h-56 w-full resize-none [field-sizing:content] bg-transparent px-4 py-1 leading-5 outline-none placeholder:text-muted-foreground"
                />
                <div className="flex items-center gap-1.5 p-2">
                  <DropdownMenu
                    label="Saved replies"
                    placement="top-start"
                    trigger={
                      <>
                        <Zap />
                        Saved replies
                      </>
                    }
                    triggerProps={{ variant: "ghost" }}
                    items={saved.map((entry) => ({
                      label: entry.name,
                      onSelect: () =>
                        setDraft((old) => (old.trim() ? `${old.trim()}\n\n${entry.text}` : `Hi ${current.who.split(" ")[0]},\n\n${entry.text}`)),
                    }))}
                  />
                  <span className="ml-auto" />
                  {mode === "Reply" && (
                    <SwankButton className="max-sm:hidden" disabled={!draft.trim()} onClick={() => send(true)}>
                      Send and close
                    </SwankButton>
                  )}
                  <SwankButton variant="primary" disabled={!draft.trim()} onClick={() => send()}>
                    {mode === "Reply" ? "Send" : "Add note"}
                  </SwankButton>
                </div>
              </div>
            </div>
          </main>

          <aside aria-label="Customer" className="hidden w-68 shrink-0 overflow-y-auto border-l border-border/70 xl:block">
            <div className="flex flex-col items-center px-5 pt-7 pb-5 text-center">
              <SwankAvatar name={current.who} className="size-14 text-lg" />
              <h2 className="mt-3 text-sm font-medium">{current.who}</h2>
              <p className="text-muted-foreground">{current.company}</p>
            </div>
            <dl className="space-y-2.5 border-t border-border/70 p-5">
              {[
                ["Plan", current.plan],
                ["Customer since", current.since],
                ["Spent", `$${current.spent.toLocaleString("en-US")}`],
                ["Status", current.state],
              ].map(([term, value]) => (
                <div key={term} className="flex justify-between">
                  <dt className="text-muted-foreground">{term}</dt>
                  <dd className="font-medium tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <section className="border-t border-border/70 p-5">
              <h3 className="mb-3 font-medium">Recent orders</h3>
              <ul className="space-y-3">
                {[
                  ["12 stone mugs", "Delivered today"],
                  ["Linen aprons", "December 2"],
                  ["Oak boards", "October 19"],
                ].map(([name, when]) => (
                  <li key={name} className="flex items-center gap-3">
                    <span aria-hidden className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                      <Package className="size-3.5" />
                    </span>
                    <span>
                      <span className="block font-medium">{name}</span>
                      <span className="text-xs text-muted-foreground">{when}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="border-t border-border/70 p-5">
              <TagInput label="Tags" value={current.tags} onValueChange={(tags) => patch({ tags })} placeholder="Add a tag" />
            </section>
          </aside>
        </>
      )}
      <Toaster />
    </div>
  )
}
