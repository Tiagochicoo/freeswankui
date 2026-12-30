"use client"

import * as React from "react"
import {
  ArrowDown,
  ArrowUp,
  Bell,
  Blocks,
  Bot,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  History,
  House,
  KeyRound,
  MessagesSquare,
  Pause,
  Play,
  Plus,
  Repeat,
  Search,
  SearchX,
  Settings2,
  TreePine,
} from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"
import { Badge, type Tone } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Dialog } from "@/components/swank/dialog"
import { EmptyState } from "@/components/swank/empty-state"
import { NumberInput } from "@/components/swank/number-input"
import { Select } from "@/components/swank/select"
import { SideSheet } from "@/components/swank/side-sheet"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { TickProgress } from "@/components/swank/tick-progress"
import { toast, Toaster } from "@/components/swank/toaster"
import { UnderlineTabs } from "@/components/swank/underline-tabs"
import { UsageMeter } from "@/components/swank/usage-meter"
import { cn } from "@/lib/utils"

type State = "Live" | "Running" | "Paused" | "Failing"
type Run = { what: string; when: string; took: string; failed?: boolean }
type Agent = {
  name: string
  job: string
  state: State
  runs: number[]
  credits: number
  limit: number
  parent?: string
  recent: Run[]
  problem?: { title: string; text: string }
}
const run = (what: string, when: string, took: string, failed?: boolean): Run => ({ what, when, took, failed })
const first: Agent[] = [
  {
    name: "Order Helper",
    job: "Tells you where an order is",
    state: "Live",
    runs: [41, 52, 70, 63, 84, 61, 92],
    credits: 2140,
    limit: 3000,
    recent: [run("Order 20418, out today", "2 min ago", "3 s"), run("Order 20377, at customs", "9 min ago", "5 s"), run("Order 20402, delivered", "14 min ago", "3 s")],
  },
  {
    name: "Returns Desk",
    job: "Handles returns from start to end",
    state: "Failing",
    runs: [38, 44, 31, 49, 25, 19, 12],
    credits: 4100,
    limit: 5000,
    recent: [run("Lamp with a bent arm", "31 min ago", "48 s", true), run("Two rugs, wrong size", "1 h ago", "41 s", true), run("Chair, changed mind", "3 h ago", "37 s")],
    problem: { title: "6 returns are stuck", text: "Refund Sender can’t pay them out. They go through once it works again." },
  },
  {
    name: "Photo Check",
    job: "Tells wear from damage",
    state: "Live",
    runs: [33, 41, 30, 44, 32, 40, 43],
    credits: 1240,
    limit: 2000,
    parent: "Returns Desk",
    recent: [run("Lamp, damaged in transit", "31 min ago", "6 s"), run("Rug, no damage", "1 h ago", "4 s"), run("Chair, light wear", "3 h ago", "5 s")],
  },
  {
    name: "Policy Match",
    job: "Finds the rule that applies",
    state: "Live",
    runs: [38, 40, 51, 42, 39, 48, 50],
    credits: 860,
    limit: 2000,
    parent: "Returns Desk",
    recent: [run("Damaged, full refund", "31 min ago", "2 s"), run("Wrong size, free swap", "1 h ago", "2 s"), run("Within 30 days", "3 h ago", "1 s")],
  },
  {
    name: "Refund Sender",
    job: "Pays money back to cards",
    state: "Failing",
    runs: [29, 24, 25, 18, 11, 6, 6],
    credits: 1630,
    limit: 2000,
    parent: "Returns Desk",
    recent: [run("$84.00 to a card", "31 min ago", "9 s", true), run("$212.50 to a card", "1 h ago", "9 s", true), run("$46.00 to a card", "Yesterday", "4 s")],
    problem: { title: "The payment service refused 6 refunds", text: "Its key expired this morning. Add a new one to continue." },
  },
  {
    name: "Live Chat Host",
    job: "Greets people on the website",
    state: "Running",
    runs: [51, 60, 62, 71, 74, 83, 90],
    credits: 1890,
    limit: 4000,
    recent: [run("Talking to 3 visitors", "Now", "1 min"), run("Gift wrapping question", "4 min ago", "52 s"), run("Handed over to Romy", "18 min ago", "2 min")],
  },
  {
    name: "Warranty Clerk",
    job: "Opens repair claims",
    state: "Paused",
    runs: [14, 21, 15, 7, 0, 0, 0],
    credits: 960,
    limit: 2000,
    recent: [run("Kettle, claim opened", "3 days ago", "22 s"), run("Desk fan, out of cover", "3 days ago", "17 s"), run("Clock, claim opened", "4 days ago", "20 s")],
  },
  {
    name: "Stock Watcher",
    job: "Warns before items run out",
    state: "Live",
    runs: [24, 24, 24, 24, 24, 24, 21],
    credits: 320,
    limit: 1000,
    recent: [run("Oak stool, 6 left", "12 min ago", "8 s"), run("Nothing to report", "1 h ago", "8 s"), run("Nothing to report", "2 h ago", "7 s")],
  },
  {
    name: "Review Reader",
    job: "Sorts reviews by topic",
    state: "Live",
    runs: [31, 22, 40, 33, 52, 41, 50],
    credits: 1450,
    limit: 2500,
    recent: [run("18 reviews, mostly delivery", "26 min ago", "31 s"), run("9 reviews, mostly sizing", "3 h ago", "19 s"), run("24 reviews, mostly praise", "Yesterday", "40 s")],
  },
]
const tone: Record<State, Tone> = { Live: "green", Running: "blue", Paused: "gray", Failing: "red" }
const days = ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"]
const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)
const number = (value: number) => value.toLocaleString("en-US")
const short = (value: number) => (value < 1000 ? String(value) : `${value / 1000}k`)
const views = ["All", "Need you", "Paused"] as const
type View = (typeof views)[number]
type SortKey = "name" | "runs" | "credits"
type Editing = { was?: string; name: string; job: string; limit: number; parent: string }

export function AgentDirectory() {
  const [agents, setAgents] = React.useState(first)
  const [active, setActive] = React.useState("Agents")
  const [open, setOpen] = React.useState(["Returns Desk"])
  const [picked, setPicked] = React.useState("Refund Sender")
  const [view, setView] = React.useState<View>("All")
  const [query, setQuery] = React.useState("")
  const [sort, setSort] = React.useState<{ key: SortKey; desc: boolean }>()
  const [sheet, setSheet] = React.useState(false)
  const [editing, setEditing] = React.useState<Editing>()
  const [key, setKey] = React.useState<string>()

  const failing = agents.filter((agent) => agent.state === "Failing")
  const paused = agents.filter((agent) => agent.state === "Paused")
  const agent = agents.find((row) => row.name === picked) ?? agents[0]
  const words = query.trim().toLowerCase()
  // A search, a view or a sort turns the tree into a plain list.
  const flat = Boolean(words) || view !== "All" || Boolean(sort)
  const rows = agents.filter(
    (row) =>
      (view === "All" || row.state === (view === "Paused" ? "Paused" : "Failing")) &&
      `${row.name} ${row.job}`.toLowerCase().includes(words) &&
      (flat || !row.parent || open.includes(row.parent))
  )
  if (sort)
    rows.sort((a, b) => {
      const order = sort.key === "name" ? a.name.localeCompare(b.name) : sort.key === "runs" ? sum(a.runs) - sum(b.runs) : a.credits - b.credits
      return sort.desc ? -order : order
    })

  const patch = (name: string, change: Partial<Agent>) => setAgents((old) => old.map((row) => (row.name === name ? { ...row, ...change } : row)))
  const pick = (name: string) => {
    setPicked(name)
    if (!matchMedia("(min-width: 80rem)").matches) setSheet(true)
  }
  const togglePause = () => {
    const before = agent.state
    const next = before === "Paused" ? (agent.problem ? "Failing" : "Live") : "Paused"
    patch(agent.name, { state: next })
    toast(next === "Paused" ? `${agent.name} is paused` : `${agent.name} is back at work`, {
      action: { label: "Undo", onClick: () => patch(agent.name, { state: before }) },
    })
  }
  const saveKey = () => {
    setKey(undefined)
    setAgents(agents.map((row) => (row.state === "Failing" ? { ...row, state: "Live", problem: undefined } : row)))
    toast("Refunds work again", { description: "The 6 that were refused are being sent now.", tone: "success" })
  }
  const taken = Boolean(editing && agents.some((row) => row.name !== editing.was && row.name.toLowerCase() === editing.name.trim().toLowerCase()))
  const save = () => {
    if (!editing?.name.trim() || taken) return
    const { was, limit } = editing
    const name = editing.name.trim()
    const job = editing.job.trim() || "No job written yet"
    const parent = editing.parent || undefined
    const next: Agent[] = was
      ? agents.map((row) => (row.name === was ? { ...row, name, job, limit, parent } : row.parent === was ? { ...row, parent: name } : row))
      : [{ name, job, limit, parent, state: "Live", runs: [0, 0, 0, 0, 0, 0, 0], credits: 0, recent: [] }, ...agents]
    // Helpers sit right under the agent they work for.
    setAgents(next.filter((row) => !row.parent).flatMap((row) => [row, ...next.filter((item) => item.parent === row.name)]))
    if (!was) {
      setView("All")
      setQuery("")
    }
    setOpen(open.map((item) => (item === was ? name : item)).concat(parent ?? []))
    setPicked(name)
    setEditing(undefined)
    toast(was ? "Settings saved" : `${name} is ready`, { tone: "success" })
  }
  const edit = () => {
    setSheet(false)
    setEditing({ was: agent.name, name: agent.name, job: agent.job, limit: agent.limit, parent: agent.parent ?? "" })
  }

  const used = sum(agents.map((row) => row.credits))
  const limit = sum(agents.map((row) => row.limit))
  const kidsOf = (name: string) => agents.filter((item) => item.parent === name)
  const details = (
    <AgentDetails
      agent={agent}
      helpers={kidsOf(agent.name)}
      onPick={setPicked}
      onPause={togglePause}
      onEdit={edit}
      onFix={() => {
        setSheet(false)
        setKey("")
      }}
    />
  )
  const heading = (label: string, id: SortKey, className?: string) => {
    const on = sort?.key === id
    const Arrow = on && !sort.desc ? ArrowUp : ArrowDown
    return (
      <th scope="col" aria-sort={on ? (sort.desc ? "descending" : "ascending") : undefined} className={cn("h-9 px-4 font-medium", className)}>
        <button
          type="button"
          onClick={() => {
            const start = id !== "name"
            setSort(!on ? { key: id, desc: start } : sort.desc === start ? { key: id, desc: !start } : undefined)
          }}
          className={cn(
            "group -mx-1.5 inline-flex h-7 items-center gap-1 rounded-md px-1.5 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
            on && "text-foreground",
            className && "flex-row-reverse"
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
          workspace={{ name: "Cedar Works", mark: <TreePine />, tint: "bg-emerald-700" }}
          active={active}
          onSelect={(label) => {
            // Alerts are the agents that need you, so they open in the same list.
            setActive(label === "Alerts" ? "Agents" : label)
            if (label === "Alerts" || label === "Agents") setView(label === "Alerts" ? "Need you" : "All")
          }}
          sections={[
            {
              items: [
                { label: "Overview", icon: House },
                { label: "Alerts", icon: Bell, badge: failing.length || undefined },
              ],
            },
            {
              label: "Work",
              items: [
                { label: "Agents", icon: Bot },
                { label: "Messages", icon: MessagesSquare },
                { label: "Routines", icon: Repeat },
              ],
            },
            {
              label: "Behind it",
              items: [
                { label: "Linked apps", icon: Blocks },
                { label: "History", icon: History },
              ],
            },
          ]}
          footer={
            <div className="rounded-xl bg-background p-3 text-xs shadow-xs ring-1 ring-border/70">
              <div className="mb-2 flex justify-between">
                <span className="font-medium">Credits</span>
                <span className="text-muted-foreground tabular-nums">
                  {number(used)} of {number(limit)}
                </span>
              </div>
              <TickProgress label="Credits" value={Math.round((used / limit) * 100)} className="h-3" />
            </div>
          }
          user={{ name: "Idris Kaplan", detail: "Operations" }}
        />
      }
      title={<Breadcrumb items={["Cedar Works", active]} />}
      actions={
        <>
          <SwankButton size="sm" variant="primary" onClick={() => setEditing({ name: "", job: "", limit: 1000, parent: "" })}>
            <Plus />
            New agent
          </SwankButton>
          <ThemeToggle />
        </>
      }
      aside={active === "Agents" ? <div className="h-full overflow-y-auto p-5">{details}</div> : undefined}
    >
      {active !== "Agents" ? (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<Bot />}
            title={`${active} goes here`}
            description="This screen shows the agent list. Put your own page behind this link."
            action={<SwankButton onClick={() => setActive("Agents")}>Back to agents</SwankButton>}
          />
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 px-4 pt-5 pb-3 sm:px-5">
            <div>
              <h1 className="text-xl font-semibold tracking-[-0.02em]">Agents</h1>
              <p className="mt-0.5 text-[13px] text-muted-foreground">
                {failing.length ? `${failing.length} need you. The rest are doing fine.` : "Everything is running as it should."}
              </p>
            </div>
            <dl className="flex gap-7">
              {[
                ["Runs this week", number(sum(agents.flatMap((row) => row.runs)))],
                ["Today", number(sum(agents.map((row) => row.runs[6])))],
                ["Credits left", number(limit - used)],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="text-lg leading-6 font-semibold tracking-[-0.02em] tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="sticky top-0 z-20 flex items-stretch justify-between gap-4 border-b border-border/70 bg-background px-4 max-sm:flex-col-reverse max-sm:gap-0 sm:px-5">
            <UnderlineTabs
              label="Which agents"
              className="border-0"
              tabs={[
                { value: "All", label: "All", count: agents.length },
                { value: "Need you", label: "Need you", count: failing.length },
                { value: "Paused", label: "Paused", count: paused.length },
              ]}
              value={view}
              onValueChange={setView}
            />
            <label className="flex h-8 items-center gap-2 self-center rounded-lg px-2.5 text-[13px] ring-1 ring-border ring-inset focus-within:ring-2 focus-within:ring-ring max-sm:h-10 max-sm:w-full sm:w-56">
              <Search aria-hidden className="size-3.5 text-muted-foreground" />
              <input
                type="search"
                aria-label="Find an agent"
                placeholder="Find an agent"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground max-sm:text-base"
              />
            </label>
          </div>
          <table className="w-full border-separate border-spacing-0 text-left text-[13px]">
            <thead className="max-md:sr-only">
              <tr className="text-xs text-muted-foreground *:sticky *:top-11 *:z-10 *:border-b *:border-border/70 *:bg-background *:first:pl-5 *:last:pr-5">
                {heading("Name", "name")}
                <th scope="col" className="px-4 font-medium">
                  Status
                </th>
                {heading("This week", "runs")}
                {heading("Credits", "credits", "text-right")}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const kids = kidsOf(row.name)
                const isOpen = open.includes(row.name)
                const share = row.credits / row.limit
                return (
                  <tr
                    key={row.name}
                    onClick={() => pick(row.name)}
                    className={cn(
                      "group/row cursor-pointer transition-colors *:border-b *:border-border/60 *:first:pl-4 *:last:pr-4 hover:bg-muted/40 sm:*:first:pl-5 sm:*:last:pr-5",
                      picked === row.name && "xl:bg-muted/70"
                    )}
                  >
                    <td className="h-15 w-full max-w-0 px-4">
                      <span className="flex items-center gap-3">
                        {!flat && row.parent && <span aria-hidden className="ml-3.5 h-15 w-4.5 shrink-0 border-l border-border" />}
                        <AgentMark tile name={row.name} working={row.state === "Running"} className="size-8" />
                        <span className="min-w-0 flex-1">
                          <button
                            type="button"
                            aria-current={picked === row.name || undefined}
                            className="block max-w-full truncate rounded font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {row.name}
                          </button>
                          <span className="block truncate text-muted-foreground">{flat && row.parent ? `Helps ${row.parent}` : row.job}</span>
                        </span>
                        {!flat && kids.length > 0 && (
                          <SwankButton
                            variant="ghost"
                            size="sm"
                            className="text-muted-foreground"
                            aria-expanded={isOpen}
                            aria-label={`${isOpen ? "Hide" : "Show"} the ${kids.length} helpers of ${row.name}`}
                            onClick={(event) => {
                              event.stopPropagation()
                              setOpen(isOpen ? open.filter((n) => n !== row.name) : [...open, row.name])
                            }}
                          >
                            <span className="max-sm:hidden">{kids.length} helpers</span>
                            <ChevronRight className={cn("transition-[rotate] motion-reduce:transition-none", isOpen && "rotate-90")} />
                          </SwankButton>
                        )}
                      </span>
                    </td>
                    <td className="px-4 max-md:text-right">
                      <Badge tone={tone[row.state]} dot={row.state === "Running" ? "live" : true}>
                        {row.state}
                      </Badge>
                    </td>
                    <td className="px-4 max-md:hidden">
                      <span className="flex items-center gap-3">
                        <MiniBars values={row.runs} label={`Runs of ${row.name}`} failing={row.state === "Failing"} />
                        <span className="w-8 tabular-nums">{sum(row.runs)}</span>
                      </span>
                    </td>
                    <td className="px-4 text-right whitespace-nowrap tabular-nums max-md:hidden">
                      <span>
                        {number(row.credits)} <span className="text-muted-foreground">/ {short(row.limit)}</span>
                      </span>
                      <span aria-hidden className="mt-1.5 ml-auto block h-1 w-24 overflow-hidden rounded-full bg-foreground/8">
                        <span
                          className={cn("block h-full rounded-full", share >= 0.8 ? "bg-amber-500" : "bg-foreground/35")}
                          style={{ width: `${Math.min(1, share) * 100}%` }}
                        />
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {rows.length === 0 && (
            <EmptyState
              className="py-20"
              icon={words ? <SearchX /> : <CircleCheck />}
              title={words ? `No agent matches “${query.trim()}”` : view === "Paused" ? "Nobody is paused" : "Nobody needs you"}
              description={words ? "Try a name, or what the agent does." : undefined}
              action={
                <SwankButton
                  onClick={() => {
                    setQuery("")
                    setView("All")
                  }}
                >
                  Show all agents
                </SwankButton>
              }
            />
          )}
        </>
      )}
      <SideSheet open={sheet} onOpenChange={setSheet} title="Agent">
        {details}
      </SideSheet>
      <Dialog
        open={Boolean(editing)}
        onOpenChange={(value) => !value && setEditing(undefined)}
        title={editing?.was ? `Settings for ${editing.was}` : "New agent"}
        footer={
          <>
            <SwankButton onClick={() => setEditing(undefined)}>Cancel</SwankButton>
            <SwankButton variant="primary" disabled={!editing?.name.trim() || taken} onClick={save}>
              {editing?.was ? "Save" : "Create agent"}
            </SwankButton>
          </>
        }
      >
        {editing && (
          <div className="space-y-4">
            <TextField
              label="Name"
              value={editing.name}
              onValueChange={(name) => setEditing({ ...editing, name })}
              error={taken ? "Another agent has this name." : undefined}
            />
            <TextField label="What it does" optional value={editing.job} onValueChange={(job) => setEditing({ ...editing, job })} />
            {!kidsOf(editing.was ?? "").length && (
              <Select
                label="Works for"
                value={editing.parent}
                onValueChange={(parent) => setEditing({ ...editing, parent })}
                options={[
                  { value: "", label: "Nobody, it works alone" },
                  ...agents.filter((row) => !row.parent && row.name !== editing.was).map((row) => ({ value: row.name, label: row.name })),
                ]}
              />
            )}
            <NumberInput
              label="Credits a month"
              min={100}
              step={100}
              value={editing.limit}
              onValueChange={(value) => setEditing((old) => old && { ...old, limit: value })}
            />
          </div>
        )}
      </Dialog>
      <Dialog
        open={key !== undefined}
        onOpenChange={(value) => !value && setKey(undefined)}
        title="New payment key"
        description="Make one in your payment account, then paste it here."
        footer={
          <>
            <SwankButton onClick={() => setKey(undefined)}>Cancel</SwankButton>
            <SwankButton variant="primary" disabled={!key?.trim()} onClick={saveKey}>
              Save and send refunds
            </SwankButton>
          </>
        }
      >
        <TextField label="Key" type="password" autoComplete="off" value={key ?? ""} onValueChange={setKey} />
      </Dialog>
      <Toaster />
    </AppShell>
  )
}

function AgentDetails({
  agent,
  helpers,
  onPick,
  onPause,
  onEdit,
  onFix,
}: {
  agent: Agent
  helpers: Agent[]
  onPick: (name: string) => void
  onPause: () => void
  onEdit: () => void
  onFix: () => void
}) {
  const stopped = agent.state === "Paused"
  return (
    <div className="space-y-6 text-[13px]">
      <div>
        <div className="flex items-center gap-3">
          <AgentMark tile name={agent.name} working={agent.state === "Running"} className="size-11 rounded-xl" />
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-[15px] font-semibold tracking-[-0.01em]">{agent.name}</h2>
            <p className="truncate text-muted-foreground">{agent.job}</p>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <SwankButton className="flex-1" onClick={onPause}>
            {stopped ? <Play /> : <Pause />}
            {stopped ? "Resume" : "Pause"}
          </SwankButton>
          <SwankButton className="flex-1" onClick={onEdit}>
            <Settings2 />
            Settings
          </SwankButton>
        </div>
      </div>
      {agent.state === "Failing" && agent.problem && (
        <div role="alert" className="flex gap-2.5 rounded-xl bg-red-500/8 p-3 text-red-800 ring-1 ring-red-500/15 ring-inset dark:text-red-300">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          <div>
            <p className="font-medium">{agent.problem.title}</p>
            <p className="mt-0.5 text-pretty">{agent.problem.text}</p>
            <SwankButton size="sm" className="mt-3 text-foreground" onClick={onFix}>
              <KeyRound />
              Update key
            </SwankButton>
          </div>
        </div>
      )}
      <section>
        <h3 className="flex justify-between font-medium">
          Runs this week <span className="tabular-nums">{number(sum(agent.runs))}</span>
        </h3>
        <WeekBars values={agent.runs} />
      </section>
      <section>
        <h3 className="mb-1 font-medium">Latest</h3>
        <ul className="divide-y divide-border/70">
          {agent.recent.map((item) => (
            <li key={item.what + item.when} className="flex items-center gap-2.5 py-2.5">
              {item.failed ? (
                <CircleAlert aria-label="Failed" className="size-4 shrink-0 text-red-600 dark:text-red-400" />
              ) : (
                <CircleCheck aria-label="Done" className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate">{item.what}</span>
                <span className="block text-xs text-muted-foreground">{item.when}</span>
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">{item.took}</span>
            </li>
          ))}
          {!agent.recent.length && <li className="py-2.5 text-muted-foreground">It has not run yet.</li>}
        </ul>
      </section>
      {helpers.length > 0 && (
        <section>
          <h3 className="mb-1.5 font-medium">Helpers</h3>
          <ul className="-mx-2">
            {helpers.map((helper) => (
              <li key={helper.name}>
                <button
                  type="button"
                  onClick={() => onPick(helper.name)}
                  className="flex h-10 w-full items-center gap-2.5 rounded-lg px-2 text-left outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <AgentMark tile name={helper.name} className="size-6 rounded-md" />
                  <span className="min-w-0 flex-1 truncate">{helper.name}</span>
                  <Badge tone={tone[helper.state]} dot>
                    {helper.state}
                  </Badge>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <UsageMeter title="Credits" parts={[{ label: "Used", value: agent.credits }]} limit={agent.limit} resets="Resets January 1" className="max-w-none" />
    </div>
  )
}

/** A bar for each day with its count on top. The last one is today. */
function WeekBars({ values }: { values: number[] }) {
  const max = Math.max(...values, 1)
  return (
    <ol className="mt-3 flex gap-1.5">
      {values.map((value, i) => (
        <li key={days[i]} aria-label={`${days[i]}, ${value} runs`} className="flex-1 text-center text-[11px] text-muted-foreground tabular-nums">
          <span className="flex h-20 flex-col justify-end gap-1">
            <span className={cn(i === 6 && "font-medium text-foreground")}>{value}</span>
            <span
              className={cn(
                "rounded-md transition-[height] duration-300 motion-reduce:transition-none",
                i === 6 ? "bg-blue-600 dark:bg-blue-500" : "bg-blue-500/30 dark:bg-blue-500/35"
              )}
              style={{ height: `${Math.max(4, (value / max) * 60)}px` }}
            />
          </span>
          <span className={cn("mt-1.5 block", i === 6 && "font-medium text-foreground")}>{days[i]}</span>
        </li>
      ))}
    </ol>
  )
}

function MiniBars({ values, label, failing }: { values: number[]; label: string; failing?: boolean }) {
  const max = Math.max(...values, 1)
  return (
    <span role="img" aria-label={`${label}: ${values.join(", ")}`} className="flex h-6 w-16 items-end gap-0.5">
      {values.map((value, i) => (
        <span
          key={i}
          className={cn("flex-1 rounded-[2px]", failing && i > 3 ? "bg-red-500/70" : i === 6 ? "bg-foreground/55" : "bg-foreground/22")}
          style={{ height: `${Math.max(8, (value / max) * 100)}%` }}
        />
      ))}
    </span>
  )
}
