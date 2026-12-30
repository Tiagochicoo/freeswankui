"use client"

import * as React from "react"
import { FolderKanban, Plus, Search, SearchX } from "lucide-react"

import { AvatarStack } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { DataTable, type Column } from "@/components/swank/data-table"
import { EmptyState } from "@/components/swank/empty-state"
import { fieldClass } from "@/components/swank/form-field"
import { ConfirmDialog } from "@/components/swank/dialog"
import { UnderlineTabs } from "@/components/swank/underline-tabs"
import { act } from "@/components/saas/act"
import { useNewProject } from "@/components/saas/app-frame"
import { DueLabel } from "@/components/saas/dashboard"
import { HoursBar, ProjectLink, StatusBadge } from "@/components/saas/project-parts"
import { Page, Ready } from "@/components/saas/states"
import { api } from "@/lib/saas/api"
import { count, shortDate, toDay } from "@/lib/saas/format"
import type { Member, Project } from "@/lib/saas/types"
import { useData } from "@/lib/saas/use-data"
import { cn } from "@/lib/utils"

type View = "open" | "risk" | "waiting" | "done"
const inView: Record<View, (project: Project) => boolean> = {
  open: (project) => project.status !== "Done",
  risk: (project) => project.status === "At risk",
  waiting: (project) => project.status === "Waiting",
  done: (project) => project.status === "Done",
}

export function Projects() {
  const { data, error } = useData("projects", api.projects)
  const { data: members = [] } = useData("members", api.members)
  const newProject = useNewProject()
  return (
    <Page
      title="Projects"
      text="Everything you do for clients."
      action={
        <SwankButton variant="primary" onClick={newProject}>
          <Plus />
          New project
        </SwankButton>
      }
    >
      <Ready data={data} error={error}>
        {(projects) =>
          projects.length ? (
            <ProjectList projects={projects} members={members} />
          ) : (
            <EmptyState framed icon={<FolderKanban />} title="No projects yet" description="Add the work you do for your first client. It takes less than a minute." action={<SwankButton onClick={newProject}>New project</SwankButton>} className="py-20" />
          )
        }
      </Ready>
    </Page>
  )
}

function ProjectList({ projects, members }: { projects: Project[]; members: Member[] }) {
  const [view, setView] = React.useState<View>("open")
  const [query, setQuery] = React.useState("")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [asking, setAsking] = React.useState(false)
  const today = toDay(new Date())
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const rows = projects.filter((project) => inView[view](project) && words.every((word) => `${project.name} ${project.client}`.toLowerCase().includes(word)))
  const nameOf = (id: string) => members.find((member) => member.id === id)?.name ?? "Someone"
  const chosen = projects.filter((project) => selected.has(project.id))

  const columns: Column<Project>[] = [
    { id: "name", header: "Project", cell: (project) => <ProjectLink project={project} className="py-2.5" />, sortValue: (project) => project.name },
    { id: "status", header: "Status", cell: (project) => <StatusBadge status={project.status} />, sortValue: (project) => project.status },
    { id: "hours", header: "Hours", cell: (project) => <HoursBar project={project} className="w-44" />, sortValue: (project) => project.hours / project.budget },
    { id: "team", header: "Team", cell: (project) => members.length > 0 && <AvatarStack names={project.team.map(nameOf)} />, className: "max-lg:hidden" },
    { id: "due", header: "Due", cell: (project) => (project.status === "Done" ? <span className="text-xs text-muted-foreground">{shortDate(project.due)}</span> : <DueLabel due={project.due} today={today} />), sortValue: (project) => project.due, align: "end" },
  ]
  const nothing = query ? (
    <EmptyState icon={<SearchX />} title={`Nothing matches “${query}”`} description="Try part of a name, or look in another tab." action={<SwankButton onClick={() => setQuery("")}>Clear the search</SwankButton>} />
  ) : (
    <EmptyState icon={<FolderKanban />} title="Nothing in this tab" description="Projects move here when their status changes." />
  )

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <UnderlineTabs
          label="Projects by status"
          value={view}
          onValueChange={(next) => {
            setView(next)
            setSelected(new Set())
          }}
          tabs={(["open", "risk", "waiting", "done"] as const).map((value) => ({ value, label: { open: "Open", risk: "At risk", waiting: "Waiting", done: "Done" }[value], count: projects.filter(inView[value]).length }))}
          className="min-w-0 flex-1 max-sm:basis-full"
        />
        <label className={cn(fieldClass, "sm:w-60")}>
          <Search aria-hidden className="size-3.5 text-muted-foreground" />
          <input type="search" aria-label="Search projects" placeholder="Search" value={query} onChange={(event) => setQuery(event.target.value)} className="h-9 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground" />
        </label>
      </div>
      <DataTable
        label="Projects"
        noun="projects"
        rows={rows}
        columns={columns}
        getRowId={(project) => project.id}
        getRowLabel={(project) => project.name}
        selected={selected}
        onSelectedChange={setSelected}
        defaultSort={{ id: "due", desc: view === "done" }}
        empty={nothing}
        className="max-md:hidden"
        actions={
          <>
            {view !== "done" && (
              <SwankButton
                size="sm"
                onClick={async () => {
                  const ids = chosen.map((project) => project.id)
                  setSelected(new Set())
                  await act(Promise.all(ids.map((id) => api.setStatus(id, "Done"))), `${count(ids.length, "project")} finished`)
                }}
              >
                Mark as done
              </SwankButton>
            )}
            <SwankButton size="sm" variant="danger" onClick={() => setAsking(true)}>
              Delete
            </SwankButton>
          </>
        }
      />
      {/* On phones a table would need sideways scrolling, so every project is a card. */}
      <ul className="space-y-3 md:hidden">
        {[...rows]
          .sort((a, b) => a.due.localeCompare(b.due))
          .map((project) => (
            <li key={project.id} className="rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70">
              <div className="flex items-start justify-between gap-3">
                <ProjectLink project={project} />
                <StatusBadge status={project.status} />
              </div>
              <div className="mt-4 flex items-center gap-4">
                <HoursBar project={project} className="flex-1" />
                {project.status !== "Done" && <DueLabel due={project.due} today={today} />}
              </div>
            </li>
          ))}
        {rows.length === 0 && <li className="rounded-2xl ring-1 ring-border/70">{nothing}</li>}
      </ul>
      <ConfirmDialog
        open={asking}
        onOpenChange={setAsking}
        title={`Delete ${count(chosen.length, "project")}?`}
        description="Their tasks and notes go too. You can undo it for a few seconds."
        confirmLabel="Delete"
        onConfirm={async () => {
          const removed = chosen
          if (await act(Promise.all(removed.map((project) => api.deleteProject(project.id))), `${count(removed.length, "project")} deleted`, () => Promise.all(removed.map((project) => api.restoreProject(project))))) setSelected(new Set())
        }}
      />
    </>
  )
}
