"use client"

import * as React from "react"
import { Bell, Blocks, Bot, ChevronRight, History, House, MessagesSquare, Pause, Play, Plus, Repeat, Search, Settings2, TreePine } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"
import { SwankButton } from "@/components/swank/button"
import { Badge } from "@/components/swank/badge"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { TickProgress } from "@/components/swank/tick-progress"
import { UsageMeter } from "@/components/swank/usage-meter"
import { cn } from "@/lib/utils"

type Row = {
  name: string
  job: string
  state: "Live" | "Running" | "Paused" | "Failing"
  runs: number[]
  credits: number
  limit: number
  parent?: string
}
const agents: Row[] = [
  { name: "Order Helper", job: "Tells you where an order is", state: "Live", runs: [4, 5, 7, 6, 8, 6, 9], credits: 2140, limit: 3000 },
  { name: "Returns Desk", job: "Handles returns from start to end", state: "Failing", runs: [6, 7, 5, 8, 4, 3, 2], credits: 4100, limit: 5000 },
  {
    name: "Photo Check",
    job: "Tells wear from damage",
    state: "Live",
    runs: [3, 4, 3, 4, 3, 4, 4],
    credits: 1240,
    limit: 2000,
    parent: "Returns Desk",
  },
  {
    name: "Policy Match",
    job: "Finds the rule that applies",
    state: "Live",
    runs: [4, 4, 5, 4, 4, 5, 5],
    credits: 860,
    limit: 2000,
    parent: "Returns Desk",
  },
  {
    name: "Refund Sender",
    job: "Pays money back to cards",
    state: "Failing",
    runs: [5, 4, 4, 3, 2, 1, 1],
    credits: 1630,
    limit: 2000,
    parent: "Returns Desk",
  },
  { name: "Live Chat Host", job: "Greets people on the website", state: "Running", runs: [5, 6, 6, 7, 7, 8, 9], credits: 1890, limit: 4000 },
  { name: "Warranty Clerk", job: "Opens repair claims", state: "Paused", runs: [2, 3, 2, 1, 0, 0, 0], credits: 960, limit: 2000 },
  { name: "Stock Watcher", job: "Warns before items run out", state: "Live", runs: [1, 1, 2, 1, 2, 2, 2], credits: 320, limit: 1000 },
  { name: "Review Reader", job: "Sorts reviews by topic", state: "Live", runs: [3, 2, 4, 3, 5, 4, 5], credits: 1450, limit: 2500 },
]
const tone = { Live: "green", Running: "blue", Paused: "gray", Failing: "red" } as const

export function AgentDirectory() {
  const [open, setOpen] = React.useState(["Returns Desk"])
  const [picked, setPicked] = React.useState("Refund Sender")
  const [paused, setPaused] = React.useState<string[]>([])
  const [query, setQuery] = React.useState("")
  const state = (row: Row) => (paused.includes(row.name) ? "Paused" : row.state)
  const rows = agents.filter((row) => (query ? row.name.toLowerCase().includes(query.toLowerCase()) : !row.parent || open.includes(row.parent)))
  const agent = agents.find((row) => row.name === picked)!
  return (
    <AppShell
      variant="inset"
      sidebar={
        <AppSidebar
          workspace={{ name: "Cedar Works", mark: <TreePine />, tint: "bg-emerald-700" }}
          active="Agents"
          sections={[
            {
              items: [
                { label: "Overview", icon: House },
                { label: "Alerts", icon: Bell, badge: 2 },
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
                <span className="text-muted-foreground tabular-nums">14,590 of 21,500</span>
              </div>
              <TickProgress label="Credits" value={68} className="h-3" />
            </div>
          }
          user={{ name: "Idris Kaplan" }}
        />
      }
      title={<Breadcrumb items={["Cedar Works", "Agents"]} />}
      actions={
        <>
          <SwankButton size="sm" variant="primary">
            <Plus />
            New agent
          </SwankButton>
          <ThemeToggle />
        </>
      }
      aside={
        <div className="h-full space-y-5 overflow-y-auto p-5 text-[13px]">
          <div className="flex items-center gap-3">
            <AgentMark tile name={agent.name} className="size-10 rounded-xl" />
            <div>
              <h2 className="font-semibold">{agent.name}</h2>
              <p className="text-muted-foreground">{agent.job}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <SwankButton
              className="flex-1"
              onClick={() => setPaused(paused.includes(picked) ? paused.filter((n) => n !== picked) : [...paused, picked])}
            >
              {state(agent) === "Paused" ? (
                <>
                  <Play />
                  Resume
                </>
              ) : (
                <>
                  <Pause />
                  Pause
                </>
              )}
            </SwankButton>
            <SwankButton className="flex-1">
              <Settings2 />
              Settings
            </SwankButton>
          </div>
          {state(agent) === "Failing" && (
            <div role="alert" className="rounded-xl bg-red-500/8 p-3 text-red-800 dark:text-red-300">
              <p className="font-medium">The payment service refused 6 refunds</p>
              <p className="mt-0.5 opacity-85">Its key expired this morning. Add a new one to continue.</p>
              <SwankButton size="sm" className="mt-2.5">
                Update key
              </SwankButton>
            </div>
          )}
          <div>
            <h3 className="mb-2 font-medium">Runs this week</h3>
            <MiniBars values={agent.runs} label={`Runs of ${agent.name}`} className="h-16 w-full" />
          </div>
          <UsageMeter title="Credits" parts={[{ label: "Used", value: agent.credits }]} limit={agent.limit} resets="Resets January 1" />
        </div>
      }
    >
      <div className="flex items-center gap-2 border-b border-border/70 px-4 py-2.5">
        <Search aria-hidden className="size-3.5 text-muted-foreground" />
        <input
          aria-label="Find an agent"
          placeholder="Find an agent"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-7 flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-[13px]">
          <thead>
            <tr className="border-b border-border/70 text-xs text-muted-foreground">
              {["Name", "What it does", "Status", "This week", "Credits"].map((h) => (
                <th key={h} scope="col" className="h-9 px-4 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const kids = agents.filter((item) => item.parent === row.name).length
              const isOpen = open.includes(row.name)
              return (
                <tr
                  key={row.name}
                  onClick={() => setPicked(row.name)}
                  className={cn("cursor-pointer border-b border-border/60 hover:bg-muted/40", picked === row.name && "bg-muted/60")}
                >
                  <td className="h-11 px-4">
                    <span className={cn("flex items-center gap-2", row.parent && !query && "pl-8")}>
                      {kids > 0 ? (
                        <SwankButton
                          variant="ghost"
                          size="icon-sm"
                          className="-ml-2 size-6"
                          aria-expanded={isOpen}
                          aria-label={`${isOpen ? "Hide" : "Show"} helpers of ${row.name}`}
                          onClick={(event) => {
                            event.stopPropagation()
                            setOpen(isOpen ? open.filter((n) => n !== row.name) : [...open, row.name])
                          }}
                        >
                          <ChevronRight className={cn("transition-[rotate]", isOpen && "rotate-90")} />
                        </SwankButton>
                      ) : (
                        !row.parent && <span className="w-4" />
                      )}
                      <AgentMark name={row.name} working={state(row) === "Running"} />
                      <button type="button" className="rounded font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        {row.name}
                      </button>
                      {kids > 0 && <span className="text-xs text-muted-foreground">{kids} helpers</span>}
                    </span>
                  </td>
                  <td className="px-4 text-muted-foreground">{row.job}</td>
                  <td className="px-4">
                    <Badge appearance="outline" tone={tone[state(row)]}>
                      {state(row)}
                    </Badge>
                  </td>
                  <td className="px-4">
                    <MiniBars values={row.runs} label={`Runs of ${row.name}`} />
                  </td>
                  <td className="px-4 tabular-nums">
                    {row.credits.toLocaleString("en-US")} <span className="text-muted-foreground">/ {row.limit / 1000}k</span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </AppShell>
  )
}

function MiniBars({ values, label, className }: { values: number[]; label: string; className?: string }) {
  const max = Math.max(...values, 1)
  return (
    <span role="img" aria-label={`${label}: ${values.join(", ")}`} className={cn("flex h-5 w-16 items-end gap-0.5", className)}>
      {values.map((value, i) => (
        <span key={i} className="flex-1 rounded-[2px] bg-foreground/30" style={{ height: `${Math.max(6, (value / max) * 100)}%` }} />
      ))}
    </span>
  )
}
