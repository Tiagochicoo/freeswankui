"use client"

import * as React from "react"
import { Check, ChevronDown, Cpu, HeartPulse, Pause, Phone, Play, Sprout, TriangleAlert, Waypoints } from "lucide-react"

import { AppShell, AppSidebar, type NavSection } from "@/components/swank/app-shell"
import { Badge, type Tone, tones } from "@/components/swank/badge"
import { BarChart } from "@/components/swank/bar-chart"
import { SwankButton } from "@/components/swank/button"
import { EmptyState } from "@/components/swank/empty-state"
import { IconButton } from "@/components/swank/icon-button"
import { Panel } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { StatCard, StatGroup } from "@/components/swank/stat-card"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Health = "good" | "slow" | "broken" | "paused"
type Flow = { id: string; name: string; does: string; runs: number[]; health: Health; every: string; typical: string }
type Trouble = {
  id: string
  flow: string
  cause: string
  detail: string
  count: number
  when: string
  fix: string
  state: "open" | "trying" | "fixed"
}

// 1 is fine, 2 is slow, 0 failed. Each flow has its last 40 runs.
const history = (seed: number, bad: number[], slow: number[]) =>
  Array.from({ length: 40 }, (_, i) => (bad.includes(i) ? 0 : slow.includes(i) || (i * seed) % 29 === 3 ? 2 : 1))
const firstFlows: Flow[] = [
  {
    id: "water",
    name: "Water the beds",
    does: "Reads the soil and opens the valves",
    runs: history(7, [33, 36, 38, 39], [31, 34, 37]),
    health: "broken",
    every: "Every 20 min",
    typical: "42 s",
  },
  {
    id: "frost",
    name: "Frost warning",
    does: "Closes the roof below two degrees",
    runs: history(5, [], []),
    health: "good",
    every: "Every 5 min",
    typical: "3 s",
  },
  {
    id: "count",
    name: "Count the seedlings",
    does: "Looks at the tray photos",
    runs: history(11, [12], [28, 30, 32, 33, 35, 36, 38, 39]),
    health: "slow",
    every: "Every hour",
    typical: "2 min",
  },
  {
    id: "order",
    name: "Send orders to packing",
    does: "Moves paid orders to the tablets",
    runs: history(3, [9], []),
    health: "good",
    every: "When paid",
    typical: "1 s",
  },
  {
    id: "bees",
    name: "Bee door",
    does: "Opens the hive when it is warm",
    runs: history(13, [], [4]),
    health: "good",
    every: "Twice a day",
    typical: "8 s",
  },
  {
    id: "news",
    name: "Friday letter",
    does: "Writes to the regulars",
    runs: history(17, [], []),
    health: "paused",
    every: "Fridays",
    typical: "4 min",
  },
]
const firstTroubles: Trouble[] = [
  {
    id: "t1",
    flow: "water",
    cause: "Valve 3 does not answer",
    detail: "The pump room box went silent at 9:12. Beds 7 to 11 were not watered.",
    count: 14,
    when: "4 min ago",
    fix: "Restart the box in the pump room, then try again.",
    state: "open",
  },
  {
    id: "t2",
    flow: "count",
    cause: "Photos are too dark",
    detail: "The lamp over tray 2 is out, so each photo is read three times.",
    count: 8,
    when: "26 min ago",
    fix: "Change the lamp, or skip tray 2 for now.",
    state: "open",
  },
  {
    id: "t3",
    flow: "order",
    cause: "One order has no address",
    detail: "Order 5519 was paid, but the address is empty.",
    count: 1,
    when: "Yesterday",
    fix: "Ask the buyer for it.",
    state: "open",
  },
]
const healths: Record<Health, { label: string; tone: Tone }> = {
  good: { label: "Fine", tone: "green" },
  slow: { label: "Slow", tone: "amber" },
  broken: { label: "Failing", tone: "red" },
  paused: { label: "Paused", tone: "gray" },
}
const spans = {
  Day: {
    runs: [120, 118, 122, 160, 244, 262, 231, 180],
    bad: [1, 0, 2, 1, 6, 9, 3, 1],
    labels: ["0:00", "3:00", "6:00", "9:00", "12:00", "15:00", "18:00", "21:00"],
  },
  Week: { runs: [1430, 1512, 1398, 1604, 1711, 902, 860], bad: [8, 5, 21, 6, 9, 2, 3], labels: ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"] },
}

export function FlowMonitor() {
  const [flows, setFlows] = React.useState(firstFlows)
  const [troubles, setTroubles] = React.useState(firstTroubles)
  const [active, setActive] = React.useState("Health")
  const [span, setSpan] = React.useState<"Day" | "Week">("Day")
  const [only, setOnly] = React.useState("All")
  const [open, setOpen] = React.useState<string | undefined>("t1")
  const [fresh, setFresh] = React.useState(0)

  React.useEffect(() => {
    const timer = setInterval(() => setFresh((old) => (old >= 59 ? 0 : old + 1)), 1000)
    return () => clearInterval(timer)
  }, [])

  const data = spans[span]
  const total = data.runs.reduce((sum, value) => sum + value, 0)
  const failed = data.bad.reduce((sum, value) => sum + value, 0)
  const count = (health: Health) => flows.filter((flow) => flow.health === health).length
  const shown = flows.filter((flow) => only === "All" || healths[flow.health].label === only)
  const left = troubles.filter((entry) => entry.state !== "fixed")
  const retry = (trouble: Trouble) => {
    setTroubles((old) => old.map((entry) => (entry.id === trouble.id ? { ...entry, state: "trying" } : entry)))
    setTimeout(() => {
      setTroubles((old) => old.map((entry) => (entry.id === trouble.id ? { ...entry, state: "fixed" } : entry)))
      setFlows((old) => old.map((flow) => (flow.id === trouble.flow ? { ...flow, health: "good", runs: [...flow.runs.slice(3), 1, 1, 1] } : flow)))
      toast(`${trouble.count} ${trouble.count === 1 ? "run" : "runs"} went through`, { description: trouble.cause, tone: "success" })
    }, 1400)
  }
  const pause = (flow: Flow) => {
    const paused = flow.health === "paused"
    setFlows(flows.map((entry) => (entry.id === flow.id ? { ...entry, health: paused ? "good" : "paused" } : entry)))
    toast(paused ? `${flow.name} runs again` : `${flow.name} is paused`)
  }
  const sections: NavSection[] = [
    {
      items: [
        { label: "Health", icon: HeartPulse },
        { label: "Flows", icon: Waypoints, badge: flows.length },
        { label: "Machines", icon: Cpu },
        { label: "Who gets called", icon: Phone },
      ],
    },
  ]
  const worst = flows.find((flow) => flow.health === "broken")
  return (
    <AppShell
      variant="inset"
      sidebar={
        <AppSidebar
          workspace={{ name: "Glasshouse 12", mark: <Sprout />, tint: "bg-lime-700" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Idris Kaplan", detail: "Grower" }}
        />
      }
      title={<h1 className="text-sm font-medium">{active}</h1>}
      actions={
        <>
          <span className="text-[13px] text-muted-foreground tabular-nums max-sm:hidden">Checked {fresh} s ago</span>
          <SegmentedControl label="Time" options={["Day", "Week"]} value={span} onValueChange={(value) => setSpan(value as "Day" | "Week")} />
          <ThemeToggle />
        </>
      }
    >
      {active !== "Health" && (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<HeartPulse />}
            title={`${active} goes here`}
            description="This screen shows how the flows are doing. Put your own page behind this link."
            action={<SwankButton onClick={() => setActive("Health")}>Back to health</SwankButton>}
          />
        </div>
      )}
      <div className={cn("h-full overflow-y-auto", active !== "Health" && "hidden")}>
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 md:px-8">
          <div className="flex items-center gap-4">
            <span
              aria-hidden
              className={cn(
                "relative flex size-11 shrink-0 items-center justify-center rounded-2xl",
                tones[worst ? "red" : count("slow") ? "amber" : "green"].soft
              )}
            >
              {worst ? <TriangleAlert className="size-5" /> : <Check className="size-5" />}
            </span>
            <div>
              <h2 className="text-xl font-semibold tracking-tight">
                {worst ? `${worst.name} needs you` : count("slow") ? "Everything runs, one flow is slow" : "Everything is growing as it should"}
              </h2>
              <p className="text-muted-foreground">
                {count("good")} of {flows.length} flows are fine.{" "}
                {left.length ? `${left.length} ${left.length === 1 ? "problem" : "problems"} open.` : "Nothing is open."}
              </p>
            </div>
          </div>
          <StatGroup>
            <StatCard
              label="Runs"
              value={total.toLocaleString("en-US")}
              change={4.1}
              comparison={span === "Day" ? "vs. yesterday" : "vs. last week"}
              trend={data.runs}
            />
            <StatCard
              label="Failed"
              value={String(failed)}
              change={span === "Day" ? 38 : -12}
              invert
              comparison={span === "Day" ? "vs. yesterday" : "vs. last week"}
              trend={data.bad}
            />
            <StatCard
              label="Went through"
              value={`${(100 - (failed / total) * 100).toFixed(1)}%`}
              change={-0.6}
              comparison="goal is 99%"
              trend={data.runs.map((runs, i) => 100 - (data.bad[i] / runs) * 100)}
            />
          </StatGroup>
          <div className="grid items-start gap-6 xl:grid-cols-[1fr_22rem]">
            <Panel aria-label="Flows" className="overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-3">
                <h2 className="text-sm font-medium">Flows</h2>
                <div role="group" aria-label="Show" className="flex gap-1">
                  {["All", "Fine", "Slow", "Failing", "Paused"].map((entry) => (
                    <button
                      key={entry}
                      type="button"
                      aria-pressed={only === entry}
                      onClick={() => setOnly(entry)}
                      className="h-7 rounded-lg px-2.5 text-[13px] text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-muted aria-pressed:font-medium aria-pressed:text-foreground"
                    >
                      {entry}
                    </button>
                  ))}
                </div>
              </div>
              <ul className="divide-y divide-border/60">
                {shown.map((flow) => (
                  <li key={flow.id} className="px-4 py-3.5 text-[13px]">
                    <div className="flex items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="flex items-center gap-2">
                          <span className="truncate font-medium">{flow.name}</span>
                          <Badge tone={healths[flow.health].tone}>{healths[flow.health].label}</Badge>
                        </p>
                        <p className="truncate text-muted-foreground">{flow.does}</p>
                      </div>
                      <p className="shrink-0 text-right text-xs leading-5 text-muted-foreground max-sm:hidden">
                        {flow.every}
                        <br />
                        Usually {flow.typical}
                      </p>
                      <IconButton small label={flow.health === "paused" ? `Start ${flow.name}` : `Pause ${flow.name}`} onClick={() => pause(flow)}>
                        {flow.health === "paused" ? <Play /> : <Pause />}
                      </IconButton>
                    </div>
                    <div
                      role="img"
                      aria-label={`Last 40 runs: ${flow.runs.filter((run) => !run).length} failed, ${flow.runs.filter((run) => run === 2).length} slow`}
                      className={cn("mt-2.5 flex h-6 gap-[3px]", flow.health === "paused" && "opacity-35")}
                    >
                      {flow.runs.map((run, i) => (
                        <span
                          key={i}
                          className={cn(
                            "flex-1 rounded-[3px] transition-colors",
                            run === 1 ? "bg-emerald-500/75" : run === 2 ? "bg-amber-400" : "bg-red-500"
                          )}
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
              {!shown.length && <EmptyState icon={<Waypoints />} title={`No flow is ${only.toLowerCase()}`} />}
            </Panel>
            <div className="space-y-6">
              <Panel aria-label="Problems">
                <h2 className="border-b border-border/70 px-4 py-3.5 text-sm font-medium">Problems</h2>
                <ul className="divide-y divide-border/60">
                  {left.map((trouble) => (
                    <li key={trouble.id} className="text-[13px]">
                      <button
                        type="button"
                        aria-expanded={open === trouble.id}
                        onClick={() => setOpen(open === trouble.id ? undefined : trouble.id)}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left outline-none hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                      >
                        <span
                          className={cn(
                            "flex h-6 min-w-6 items-center justify-center rounded-lg px-1.5 text-xs font-medium tabular-nums",
                            tones[trouble.count > 10 ? "red" : trouble.count > 1 ? "amber" : "gray"].soft
                          )}
                        >
                          {trouble.count}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium">{trouble.cause}</span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {flows.find((flow) => flow.id === trouble.flow)?.name}, {trouble.when.toLowerCase()}
                          </span>
                        </span>
                        <ChevronDown
                          aria-hidden
                          className={cn(
                            "size-4 text-muted-foreground transition-[rotate] motion-reduce:transition-none",
                            open === trouble.id && "rotate-180"
                          )}
                        />
                      </button>
                      {open === trouble.id && (
                        <div className="space-y-3 px-4 pb-4 leading-5">
                          <p>{trouble.detail}</p>
                          <p className="rounded-xl bg-muted/60 px-3 py-2.5 text-muted-foreground">{trouble.fix}</p>
                          <div className="flex gap-2">
                            <SwankButton size="sm" variant="primary" loading={trouble.state === "trying"} onClick={() => retry(trouble)}>
                              {trouble.count === 1 ? "Try it again" : `Try all ${trouble.count} again`}
                            </SwankButton>
                            <SwankButton size="sm" onClick={() => setTroubles(troubles.filter((entry) => entry !== trouble))}>
                              Ignore
                            </SwankButton>
                          </div>
                        </div>
                      )}
                    </li>
                  ))}
                  {!left.length && (
                    <li className="px-4 py-8 text-center text-[13px] text-muted-foreground">No problems. Go and look at the plants.</li>
                  )}
                </ul>
              </Panel>
              <Panel aria-label="Runs over time" className="p-4">
                <h2 className="mb-3 text-sm font-medium">Runs over the {span.toLowerCase()}</h2>
                <BarChart title="Runs" primaryLabel="Runs" data={data.labels.map((label, i) => ({ label, primary: data.runs[i] }))} />
              </Panel>
            </div>
          </div>
        </div>
      </div>
      <Toaster />
    </AppShell>
  )
}
