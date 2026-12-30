"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Layers } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { EmptyState } from "@/components/swank/empty-state"
import { MenuSelect } from "@/components/swank/menu-select"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { TickProgress } from "@/components/swank/tick-progress"
import { TimeLanes } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

type Health = "On track" | "At risk" | "Late" | "Done"
type Project = {
  id: string
  name: string
  area: string
  lead: string
  start: number
  end: number
  progress: number
  health: Health
  spent: number
  budget: number
  next: string
}
const tone: Record<Health, Tone> = { "On track": "blue", "At risk": "amber", Late: "red", Done: "green" }
const first: Project[] = [
  {
    id: "1",
    name: "Customer portal",
    area: "Product",
    lead: "Ana Beck",
    start: 0,
    end: 9,
    progress: 0.62,
    health: "On track",
    spent: 84,
    budget: 140,
    next: "Invite the first 20 customers",
  },
  {
    id: "2",
    name: "New warehouse",
    area: "Operations",
    lead: "Tom Reed",
    start: 2,
    end: 14,
    progress: 0.3,
    health: "At risk",
    spent: 210,
    budget: 480,
    next: "Sign the lease",
  },
  {
    id: "3",
    name: "Spring range",
    area: "Design",
    lead: "Leela Varma",
    start: 1,
    end: 7,
    progress: 0.8,
    health: "On track",
    spent: 46,
    budget: 60,
    next: "Photograph 14 pieces",
  },
  {
    id: "4",
    name: "Move to new payments",
    area: "Product",
    lead: "Ryo Tanabe",
    start: 0,
    end: 4,
    progress: 0.55,
    health: "Late",
    spent: 38,
    budget: 35,
    next: "Test refunds in euros",
  },
  {
    id: "5",
    name: "Support in three languages",
    area: "Support",
    lead: "Mina Okoye",
    start: 6,
    end: 12,
    progress: 0.05,
    health: "On track",
    spent: 4,
    budget: 52,
    next: "Hire a Spanish speaker",
  },
  {
    id: "6",
    name: "Shop floor redesign",
    area: "Design",
    lead: "Leela Varma",
    start: 9,
    end: 16,
    progress: 0,
    health: "On track",
    spent: 0,
    budget: 90,
    next: "Collect three quotes",
  },
  {
    id: "7",
    name: "Year-end stock count",
    area: "Operations",
    lead: "Tom Reed",
    start: 0,
    end: 2,
    progress: 1,
    health: "Done",
    spent: 11,
    budget: 12,
    next: "Nothing left",
  },
]
const weeks = 16
const now = 3.4
const monday = (week: number) => new Date(2026, 11, 7 + week * 7).toLocaleDateString("en-US", { month: "short", day: "numeric" })
const areas = ["All", "Product", "Design", "Operations", "Support"] as const

export function ProjectPortfolio() {
  const [projects, setProjects] = React.useState(first)
  const [page, setPage] = React.useState("Portfolio")
  const [area, setArea] = React.useState<(typeof areas)[number]>("All")
  const [open, setOpen] = React.useState<string | undefined>("4")
  const shown = projects.filter((project) => area === "All" || project.area === area)
  const current = projects.find((project) => project.id === open)
  const patch = (id: string, change: Partial<Project>) =>
    setProjects(projects.map((project) => (project.id === id ? { ...project, ...change } : project)))
  const shift = (by: number) => current && patch(current.id, { start: Math.max(0, current.start + by), end: Math.min(weeks, current.end + by) })
  const sum = (key: "spent" | "budget") => shown.reduce((total, project) => total + project[key], 0)
  const count = (health: Health) => shown.filter((project) => project.health === health).length
  return (
    <div className="min-h-dvh bg-sidebar text-sm text-foreground">
      <header className="sticky top-0 z-30 flex min-h-13 flex-wrap items-center gap-x-6 gap-y-2 border-b border-border/70 bg-background px-4 py-2 sm:px-6">
        <span className="flex items-center gap-2 font-medium">
          <span aria-hidden className="flex size-6 items-center justify-center rounded-[7px] bg-orange-600 text-white">
            <Layers className="size-3.5" />
          </span>
          Tidewater
        </span>
        <nav aria-label="Main" className="flex gap-1 text-[13px] max-md:hidden">
          {["Portfolio", "Goals", "People", "Reports"].map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setPage(name)}
              aria-current={page === name ? "page" : undefined}
              className="rounded-lg px-2.5 py-1.5 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current]:bg-muted aria-[current]:font-medium aria-[current]:text-foreground"
            >
              {name}
            </button>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <SwankAvatar name="Idris Kaplan" />
        </div>
      </header>
      {page !== "Portfolio" && (
        <EmptyState
          className="py-24"
          icon={<Layers />}
          title={`${page} goes here`}
          description="This screen shows the portfolio. Put your own page behind this link."
          action={
            <SwankButton size="sm" onClick={() => setPage("Portfolio")}>
              Back to the portfolio
            </SwankButton>
          }
        />
      )}
      <main hidden={page !== "Portfolio"} className="mx-auto max-w-7xl space-y-4 p-4 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-[-0.03em]">Portfolio</h1>
            <p className="text-[13px] text-muted-foreground">
              {shown.length} projects, {count("Late") + count("At risk")} need attention.
            </p>
          </div>
          <SegmentedControl label="Area" className="max-w-full overflow-x-auto" options={areas} value={area} onValueChange={setArea} />
        </div>
        <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
          <Panel className="p-4">
            <div className="flex justify-between text-[13px]">
              <h2 className="font-medium">Health</h2>
              <span className="text-muted-foreground">{shown.length} projects</span>
            </div>
            <div aria-hidden className="mt-4 flex h-2.5 gap-1">
              {(Object.keys(tone) as Health[]).filter(count).map((health) => (
                <span
                  key={health}
                  className={cn("rounded-full transition-[flex-grow]", tones[tone[health]].solid)}
                  style={{ flexGrow: count(health) }}
                />
              ))}
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
              {(Object.keys(tone) as Health[]).map((health) => (
                <li key={health} className="flex items-center gap-2">
                  <span aria-hidden className={cn("size-2 rounded-full", tones[tone[health]].solid)} />
                  <span className="text-muted-foreground">{health}</span>
                  <span className="font-medium tabular-nums">{count(health)}</span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel className="p-4">
            <h2 className="text-[13px] font-medium">Budget</h2>
            <p className="mt-2 text-2xl font-semibold tracking-[-0.03em] tabular-nums">
              ${sum("spent")}k<span className="text-base font-normal text-muted-foreground"> of ${sum("budget")}k</span>
            </p>
            <TickProgress className="mt-3" label="Budget used" value={Math.round((sum("spent") / Math.max(1, sum("budget"))) * 100)} />
          </Panel>
        </div>
        <Panel>
          <PanelHeader title="Timeline" description="Pick a bar to see the project and move its dates." />
          <div className="overflow-x-auto px-4 pb-4">
            <div className="sm:min-w-[760px]">
              <TimeLanes
                label="Projects by week"
                start={0}
                end={weeks}
                now={now}
                labelWidth={210}
                laneHeight={46}
                ticks={[0, 2, 4, 6, 8, 10, 12, 14]}
                formatTick={monday}
                selected={open}
                onSelect={setOpen}
                lanes={shown.map((project) => ({
                  id: project.id,
                  label: project.name,
                  detail: project.lead,
                  bars: [
                    {
                      id: project.id,
                      start: project.start,
                      end: project.end,
                      tone: tone[project.health],
                      progress: project.progress,
                      label: `${Math.round(project.progress * 100)}%`,
                      title: `${project.name}, ${monday(project.start)} to ${monday(project.end)}`,
                    },
                  ],
                }))}
              />
            </div>
          </div>
        </Panel>
        {current && (
          <Panel>
            <PanelHeader
              title={current.name}
              description={`${current.area}, led by ${current.lead}`}
              icon={<SwankAvatar name={current.lead} shape="square" className="size-9" />}
              action={
                <MenuSelect
                  label="Health"
                  align="end"
                  icon={<span className={cn("size-2 rounded-full", tones[tone[current.health]].solid)} />}
                  options={Object.keys(tone) as Health[]}
                  value={current.health}
                  onValueChange={(health) => patch(current.id, { health, ...(health === "Done" && { progress: 1 }) })}
                />
              }
            />
            <div className="grid gap-6 border-t border-border/70 p-4 text-[13px] sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-muted-foreground">Dates</p>
                <p className="mt-1 font-medium">
                  {monday(current.start)} to {monday(current.end)}
                </p>
                <div className="mt-2 flex gap-1.5">
                  <SwankButton size="sm" disabled={current.start === 0} onClick={() => shift(-1)}>
                    <ChevronLeft />
                    Week earlier
                  </SwankButton>
                  <SwankButton size="sm" disabled={current.end === weeks} onClick={() => shift(1)}>
                    Week later
                    <ChevronRight />
                  </SwankButton>
                </div>
              </div>
              <div>
                <label className="block">
                  <span className="flex justify-between text-muted-foreground">
                    Progress<span className="font-medium text-foreground tabular-nums">{Math.round(current.progress * 100)}%</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(current.progress * 100)}
                    onChange={(event) => patch(current.id, { progress: Number(event.target.value) / 100 })}
                    className="mt-2 w-full accent-blue-600"
                  />
                </label>
              </div>
              <div>
                <p className="text-muted-foreground">Spent</p>
                <p className="mt-1 font-medium tabular-nums">
                  ${current.spent}k of ${current.budget}k
                </p>
                {current.spent > current.budget && <p className={cn("mt-1", tones.red.text)}>${current.spent - current.budget}k over budget</p>}
              </div>
              <div>
                <p className="text-muted-foreground">Next step</p>
                <p className="mt-1 font-medium">{current.next}</p>
              </div>
            </div>
          </Panel>
        )}
      </main>
    </div>
  )
}
