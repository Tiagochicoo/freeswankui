"use client"

import * as React from "react"
import { ArrowRight, Check, FolderKanban, PartyPopper, Plus, UserPlus, WalletCards, X } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { BarChart } from "@/components/swank/bar-chart"
import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { EmptyState } from "@/components/swank/empty-state"
import { IconButton } from "@/components/swank/icon-button"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Skeleton } from "@/components/swank/skeleton"
import { StatCard, StatGroup } from "@/components/swank/stat-card"
import { act } from "@/components/saas/act"
import { useNewProject } from "@/components/saas/app-frame"
import { AppLink, useNav } from "@/components/saas/nav"
import { HoursBar, ProjectLink, StatusBadge } from "@/components/saas/project-parts"
import { LoadError, Page } from "@/components/saas/states"
import { api } from "@/lib/saas/api"
import { ago, count, daysUntil, dueText, shortDate, toDay } from "@/lib/saas/format"
import type { Activity, Member, Profile, Project, Week, Workspace } from "@/lib/saas/types"
import { preview, useData } from "@/lib/saas/use-data"
import { cn } from "@/lib/utils"

export function Dashboard() {
  const workspace = useData("workspace", api.workspace)
  const profile = useData("profile", api.profile)
  const projects = useData("projects", api.projects)
  const weeks = useData("weeks", api.weeks)
  const activity = useData("activity", api.activity)
  const members = useData("members", api.members)
  const newProject = useNewProject()
  const error = [workspace, profile, projects, weeks, activity, members].find((item) => item.error)?.error
  if (error)
    return (
      <Page title="Dashboard">
        <LoadError message={error} />
      </Page>
    )
  if (!workspace.data || !profile.data || !projects.data || !weeks.data || !activity.data || !members.data) return <DashboardLoading />
  return (
    <DashboardView
      now={new Date()}
      workspace={workspace.data}
      profile={profile.data}
      projects={projects.data}
      weeks={weeks.data}
      activity={activity.data}
      members={members.data}
      onNewProject={newProject}
      onTask={(project, task, done) => {
        setTask(project, task, done)
        void act(api.setTaskDone(project, task, done))
      }}
    />
  )
}

/** Ticks a task on screen before the server has answered. */
export function setTask(projectId: string, taskId: string, done: boolean) {
  const change = (project: Project) => (project.id === projectId ? { ...project, tasks: project.tasks.map((task) => (task.id === taskId ? { ...task, done } : task)) } : project)
  preview<Project[]>("projects", (list) => list.map(change))
  preview<Project | null>(`project:${projectId}`, (project) => project && change(project))
}

const ranges = [
  { value: "6", label: "6 weeks" },
  { value: "12", label: "12 weeks" },
] as const

/** The dashboard without any loading, so the landing page can show it too. */
export function DashboardView({
  now,
  workspace,
  profile,
  projects,
  weeks,
  activity,
  members,
  onNewProject,
  onTask,
}: {
  now: Date
  workspace: Workspace
  profile: Profile
  projects: Project[]
  weeks: Week[]
  activity: Activity[]
  members: Member[]
  onNewProject?: () => void
  onTask?: (projectId: string, taskId: string, done: boolean) => void
}) {
  const [range, setRange] = React.useState<"6" | "12">("12")
  // Tasks ticked during this visit stay in the list, so a slip is easy to undo.
  const [ticked, setTicked] = React.useState<string[]>([])
  const today = toDay(now)
  const open = projects.filter((project) => project.status !== "Done")
  const late = open.filter((project) => daysUntil(project.due, today) < 0)
  const mine = open
    .flatMap((project) => project.tasks.map((task) => ({ ...task, project })))
    .filter((task) => task.who === profile.id && (!task.done || ticked.includes(task.id)))
    .sort((a, b) => (a.due ?? "9").localeCompare(b.due ?? "9"))
  const risky = open.filter((project) => project.status === "At risk").length
  const dueSoon = mine.filter((task) => !task.done && task.due && daysUntil(task.due, today) <= 7).length
  const next = [...open].sort((a, b) => a.due.localeCompare(b.due)).slice(0, 5)
  const shown = weeks.slice(-Number(range))
  const total = (week?: Week) => (week ? week.client + week.internal : 0)
  const [before, last] = [weeks.at(-3), weeks.at(-2)]
  const change = total(before) ? Math.round((total(last) / total(before) - 1) * 100) : undefined
  const clientHours = weeks.reduce((sum, week) => sum + week.client, 0)
  const allHours = weeks.reduce((sum, week) => sum + total(week), 0)
  const firstName = profile.name.split(" ")[0]

  if (projects.length === 0) return <FirstSteps firstName={firstName} members={members} workspace={workspace} onNewProject={onNewProject} />

  return (
    <Page
      title={`Hello, ${firstName}`}
      text={
        dueSoon || late.length
          ? `${dueSoon ? `${count(dueSoon, "task")} of yours ${dueSoon === 1 ? "is" : "are"} due this week` : "No tasks of yours are due this week"}${late.length ? `, and ${count(late.length, "project is", "projects are")} late` : ""}.`
          : "Nothing of yours is due this week."
      }
      action={
        <SwankButton variant="primary" onClick={onNewProject}>
          <Plus />
          New project
        </SwankButton>
      }
    >
      {!workspace.welcomed && members.length === 1 && <InviteHint />}
      <StatGroup>
        <Stat label="Open projects" value={String(open.length)} detail={risky ? `${risky} at risk` : "All on course"} warn={risky > 0} />
        <StatCard label="Hours last week" value={String(total(last))} change={change} comparison="than the week before" trend={weeks.slice(0, -1).map(total)} formatTrend={(value) => `${value} h`} trendLabels={weeks.slice(0, -1).map((week) => `Week of ${shortDate(week.week)}`)} />
        <Stat label="Spent on clients" value={`${allHours ? Math.round((clientHours / allHours) * 100) : 0}%`} detail="Of all hours, in 12 weeks" />
        <Stat label="Hours left in budgets" value={String(open.reduce((sum, project) => sum + Math.max(0, project.budget - project.hours), 0))} detail={`Across ${count(open.length, "open project")}`} />
      </StatGroup>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.65fr_1fr]">
        <Panel>
          <PanelHeader title="Hours by week" description="This week is still counting" action={<SegmentedControl label="Range" options={ranges} value={range} onValueChange={setRange} />} />
          <div className="px-4 pb-4">
            <BarChart
              title="Hours by week"
              legend
              height={276}
              labels={shown.map((week) => shortDate(week.week))}
              series={[
                { label: "Clients", values: shown.map((week) => week.client) },
                { label: "Our own work", values: shown.map((week) => week.internal), color: "color-mix(in oklab, var(--foreground) 22%, transparent)" },
              ]}
              format={(value) => `${value} h`}
            />
          </div>
        </Panel>
        <Panel className="flex flex-col">
          <PanelHeader title="Your tasks" description={mine.length ? "The next one is on top" : undefined} />
          {mine.length ? (
            <ul className="flex-1 px-4 pb-3">
              {mine.slice(0, 6).map((task) => (
                <li key={task.id} className="flex items-start justify-between gap-3 border-t border-border/70 py-2.5">
                  <Checkbox
                    label={<span className={cn("transition-colors", task.done && "text-muted-foreground line-through")}>{task.title}</span>}
                    description={task.project.client}
                    checked={task.done}
                    onCheckedChange={(done) => {
                      setTicked([...ticked, task.id])
                      onTask?.(task.project.id, task.id, done)
                    }}
                  />
                  {task.due && !task.done && <DueLabel due={task.due} today={today} />}
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={<Check />} title="All done" description="Tasks with your name on them show up here." className="my-auto" />
          )}
        </Panel>

        <Panel>
          <PanelHeader
            title="Next deadlines"
            action={
              <AppLink to="/projects" className="group relative flex h-7 items-center gap-1 rounded-md text-[13px] text-muted-foreground after:absolute after:-inset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                All projects
                <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </AppLink>
            }
          />
          {next.length ? (
            <ul className="px-4 pb-2 text-[13px]">
              {next.map((project) => (
                <li key={project.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 border-t border-border/70 py-3 sm:grid-cols-[1.4fr_1fr_5.5rem_5rem]">
                  <ProjectLink project={project} />
                  <HoursBar project={project} className="max-sm:order-last max-sm:col-span-2" />
                  <span className="max-sm:hidden">
                    <StatusBadge status={project.status} />
                  </span>
                  <span className="text-right">
                    <DueLabel due={project.due} today={today} />
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={<PartyPopper />} title="Everything is finished" description="Start a project and its deadline shows up here." action={<SwankButton onClick={onNewProject}>New project</SwankButton>} />
          )}
        </Panel>
        <Panel>
          <PanelHeader title="Lately" />
          <ul className="px-4 pb-4 text-[13px]">
            {activity.slice(0, 5).map((item) => {
              const project = projects.find((one) => one.id === item.project)
              return (
                <li key={item.id} className="relative flex gap-3 pb-4 last:pb-0 not-last:before:absolute not-last:before:top-8 not-last:before:bottom-1 not-last:before:left-3 not-last:before:w-px not-last:before:bg-border">
                  <SwankAvatar name={item.who} />
                  <p className="min-w-0 leading-5 text-pretty text-muted-foreground">
                    <span className="font-medium text-foreground">{item.who}</span> {item.what}
                    {project && (
                      <>
                        {" in "}
                        <AppLink to={`/projects/${project.id}`} className="rounded-sm text-foreground underline decoration-foreground/20 underline-offset-3 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-ring">
                          {project.name}
                        </AppLink>
                      </>
                    )}
                    <span className="block text-xs">{ago(item.at, now)}</span>
                  </p>
                </li>
              )
            })}
          </ul>
        </Panel>
      </div>
    </Page>
  )
}

/** Looks like a StatCard, with a plain line of text where that shows a change. */
function Stat({ label, value, detail, warn }: { label: string; value: string; detail: string; warn?: boolean }) {
  return (
    <div className="min-w-0 p-4">
      <p className="truncate text-[13px] leading-6 text-muted-foreground">{label}</p>
      <p className="mt-2 text-[26px] leading-8 font-medium tracking-[-0.03em] tabular-nums">{value}</p>
      <p className={cn("mt-1.5 truncate text-xs leading-4", warn ? "font-medium text-amber-800 dark:text-amber-400" : "text-muted-foreground")}>{detail}</p>
    </div>
  )
}

export function DueLabel({ due, today }: { due: string; today: string }) {
  const days = daysUntil(due, today)
  return (
    <span className={cn("shrink-0 text-xs leading-5 whitespace-nowrap tabular-nums", days < 0 ? "font-medium text-red-700 dark:text-red-400" : days < 2 ? "font-medium text-amber-800 dark:text-amber-400" : "text-muted-foreground")}>
      {dueText(due, today)}
    </span>
  )
}

function InviteHint() {
  const nav = useNav()
  return (
    <Panel className="mb-4 flex items-center gap-3 p-3 pl-4 text-[13px]">
      <UserPlus aria-hidden className="size-4 shrink-0 text-muted-foreground" />
      <p className="min-w-0 flex-1 text-pretty">
        <span className="font-medium">You are on your own here.</span> <span className="text-muted-foreground">Invite the people you work with, so tasks can have names on them.</span>
      </p>
      <SwankButton size="sm" onClick={() => nav.go("/team?invite=1")}>
        Invite people
      </SwankButton>
      <IconButton small label="Hide this" onClick={() => void act(api.saveWorkspace({ welcomed: true }))}>
        <X />
      </IconButton>
    </Panel>
  )
}

function FirstSteps({ firstName, members, workspace, onNewProject }: { firstName: string; members: Member[]; workspace: Workspace; onNewProject?: () => void }) {
  const nav = useNav()
  const steps = [
    { icon: FolderKanban, title: "Start your first project", text: "A name, a client and a deadline are enough.", action: "New project", done: false, run: () => onNewProject?.() },
    { icon: UserPlus, title: "Invite your team", text: "Give tasks to people and see who is free.", action: "Invite people", done: members.length > 1, run: () => nav.go("/team?invite=1") },
    { icon: WalletCards, title: "Look at the plans", text: `You are on ${workspace.plan === "free" ? "Free, with room for three open projects" : "a paid plan"}.`, action: "See plans", done: workspace.plan !== "free", run: () => nav.go("/settings/billing") },
  ]
  return (
    <Page title={`Welcome, ${firstName}`} text={`${workspace.name} is ready. Here is a good way to begin.`}>
      <ol className="grid gap-4 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.title} className={cn("flex flex-col rounded-2xl bg-card p-5 shadow-xs ring-1 ring-border/70", i === 0 && "shadow-lg shadow-black/5 ring-foreground/15")}>
            <span className="flex size-10 items-center justify-center rounded-xl bg-muted">{step.done ? <Check aria-label="Done" className="size-4.5 text-emerald-600 dark:text-emerald-400" /> : <step.icon aria-hidden className="size-4.5" />}</span>
            <h2 className="mt-5 font-semibold tracking-[-0.01em]">{step.title}</h2>
            <p className="mt-1 mb-5 text-sm leading-6 text-pretty text-muted-foreground">{step.text}</p>
            <SwankButton variant={i === 0 ? "primary" : "outline"} className="mt-auto self-start" onClick={step.run}>
              {step.action}
            </SwankButton>
          </li>
        ))}
      </ol>
      <Panel className="mt-4">
        <EmptyState icon={<FolderKanban />} title="Your week shows up here" description="Deadlines, hours and tasks fill in as soon as there is a project." />
      </Panel>
    </Page>
  )
}

function DashboardLoading() {
  return (
    <div role="status" aria-label="Loading the dashboard" className="mx-auto w-full max-w-6xl px-4 py-6 transition-opacity delay-150 duration-300 sm:px-6 sm:py-8 starting:opacity-0">
      <Skeleton className="h-7 w-48" />
      <Skeleton className="mt-2 w-72 max-w-full" />
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-26 rounded-2xl" />
        ))}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.65fr_1fr]">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-80 rounded-2xl" />
        ))}
      </div>
    </div>
  )
}
