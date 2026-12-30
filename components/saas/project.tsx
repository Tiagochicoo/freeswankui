"use client"

import * as React from "react"
import { Clock, Ellipsis, ListTodo, Pencil, Plus, Trash2 } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { ConfirmDialog, Dialog } from "@/components/swank/dialog"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { EmptyState } from "@/components/swank/empty-state"
import { fieldClass } from "@/components/swank/form-field"
import { IconButton } from "@/components/swank/icon-button"
import { MenuSelect } from "@/components/swank/menu-select"
import { NumberInput } from "@/components/swank/number-input"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { TextArea } from "@/components/swank/text-area"
import { act } from "@/components/saas/act"
import { DueLabel, setTask } from "@/components/saas/dashboard"
import { useNav } from "@/components/saas/nav"
import { ProjectDialog } from "@/components/saas/project-dialog"
import { ClientMark, statuses } from "@/components/saas/project-parts"
import { NotFound, Page, Ready } from "@/components/saas/states"
import { api } from "@/lib/saas/api"
import { ago, count, longDate, toDay } from "@/lib/saas/format"
import type { Activity, Member, Project, Task } from "@/lib/saas/types"
import { useData } from "@/lib/saas/use-data"
import { cn } from "@/lib/utils"

export function ProjectPage({ id }: { id: string }) {
  const { data, error } = useData(`project:${id}`, () => api.project(id))
  const { data: members = [] } = useData("members", api.members)
  const { data: activity = [] } = useData("activity", api.activity)
  if (data === null) return <NotFound inside />
  if (!data)
    return (
      <Page title="Project">
        <Ready data={data} error={error}>{() => null}</Ready>
      </Page>
    )
  return <ProjectView key={id} project={data} members={members} activity={activity.filter((item) => item.project === id)} />
}

function ProjectView({ project, members, activity }: { project: Project; members: Member[]; activity: Activity[] }) {
  const nav = useNav()
  const [editing, setEditing] = React.useState(false)
  const [asking, setAsking] = React.useState(false)
  const [logging, setLogging] = React.useState(false)
  const today = toDay(new Date())
  const nameOf = (id: string) => members.find((member) => member.id === id)?.name ?? "Someone"
  const share = Math.round((project.hours / project.budget) * 100)
  const left = project.budget - project.hours

  return (
    <Page
      title={
        <span className="flex items-center gap-3">
          <ClientMark name={project.client} className="size-10 rounded-xl text-base" />
          <span className="min-w-0">
            {project.name}
            <span className="block text-sm leading-5 font-normal tracking-normal text-muted-foreground">{project.client}</span>
          </span>
        </span>
      }
      action={
        <>
          <MenuSelect label="Status" options={statuses} value={project.status} onValueChange={(status) => void act(api.setStatus(project.id, status), `Status is now ${status}`)} />
          <SwankButton variant="primary" onClick={() => setLogging(true)}>
            <Clock />
            Log hours
          </SwankButton>
          <DropdownMenu
            label="More"
            placement="bottom-end"
            trigger={<Ellipsis />}
            triggerProps={{ size: "icon", "aria-label": "More" }}
            items={[
              { label: "Edit project", icon: <Pencil />, onSelect: () => setEditing(true) },
              "separator",
              { label: "Delete project", icon: <Trash2 />, danger: true, onSelect: () => setAsking(true) },
            ]}
          />
        </>
      }
    >
      <div className="grid items-start gap-4 lg:grid-cols-[1.65fr_1fr]">
        <Tasks project={project} members={members} today={today} />
        <div className="space-y-4">
          <Panel>
            <PanelHeader title="Hours" />
            <div className="px-4 pb-4 text-[13px]">
              <p className="flex items-baseline gap-1.5">
                <span className="text-3xl font-semibold tracking-[-0.04em] tabular-nums">{project.hours}</span>
                <span className="text-muted-foreground tabular-nums">of {project.budget} hours</span>
              </p>
              <span role="meter" aria-label="Hours used" aria-valuemin={0} aria-valuemax={project.budget} aria-valuenow={Math.min(project.hours, project.budget)} className="mt-3 block h-2 overflow-hidden rounded-full bg-foreground/10">
                <span className={cn("block h-full rounded-full transition-[width] duration-500", share > 100 ? "bg-red-500" : share > 90 ? "bg-amber-500" : "bg-brand-600 dark:bg-brand-500")} style={{ width: `${Math.min(100, share)}%` }} />
              </span>
              <p className={cn("mt-2", left < 0 ? "text-red-700 dark:text-red-400" : share > 90 ? "text-amber-800 dark:text-amber-400" : "text-muted-foreground")}>
                {left < 0 ? `${count(-left, "hour")} over the budget` : `${count(left, "hour")} left`}
              </p>
              <dl className="mt-4 space-y-2.5 border-t border-border/70 pt-4 *:flex *:justify-between *:gap-4 [&_dt]:text-muted-foreground">
                <div>
                  <dt>Lead</dt>
                  <dd className="flex items-center gap-2">
                    <SwankAvatar name={nameOf(project.lead)} className="size-5" />
                    {nameOf(project.lead)}
                  </dd>
                </div>
                <div>
                  <dt>Started</dt>
                  <dd>{longDate(project.started)}</dd>
                </div>
                <div>
                  <dt>Due</dt>
                  <dd>{longDate(project.due)}</dd>
                </div>
              </dl>
            </div>
          </Panel>
          <NoteCard project={project} />
          <Panel>
            <PanelHeader title="Lately" />
            {activity.length ? (
              <ul className="space-y-3.5 px-4 pb-4 text-[13px]">
                {activity.slice(0, 6).map((item) => (
                  <li key={item.id} className="flex gap-3">
                    <SwankAvatar name={item.who} />
                    <p className="min-w-0 leading-5 text-pretty text-muted-foreground">
                      <span className="font-medium text-foreground">{item.who}</span> {item.what}
                      <span className="block text-xs">{ago(item.at, new Date())}</span>
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-4 pb-4 text-[13px] text-muted-foreground">Changes to this project show up here.</p>
            )}
          </Panel>
        </div>
      </div>

      <LogHours open={logging} onOpenChange={setLogging} project={project} />
      <ProjectDialog open={editing} onOpenChange={setEditing} project={project} />
      <ConfirmDialog
        open={asking}
        onOpenChange={setAsking}
        title={`Delete ${project.name}?`}
        description="Its tasks and notes go too. You can undo it for a few seconds."
        confirmLabel="Delete project"
        onConfirm={async () => {
          const worked = await act(api.deleteProject(project.id), `${project.name} is deleted`, () => api.restoreProject(project))
          if (worked) nav.go("/projects", { replace: true })
        }}
      />
    </Page>
  )
}

function Tasks({ project, members, today }: { project: Project; members: Member[]; today: string }) {
  const [title, setTitle] = React.useState("")
  const [who, setWho] = React.useState(project.lead)
  const [busy, setBusy] = React.useState(false)
  const field = React.useRef<HTMLInputElement>(null)
  const done = project.tasks.filter((task) => task.done).length
  const people = members.filter((member) => !member.invited)
  const add = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!title.trim() || busy) return field.current?.focus()
    setBusy(true)
    if (await act(api.addTask(project.id, { title: title.trim(), who }))) setTitle("")
    setBusy(false)
    field.current?.focus()
  }
  const remove = (task: Task) => act(api.deleteTask(project.id, task.id), "Task deleted")
  return (
    <Panel>
      <PanelHeader title="Tasks" description={project.tasks.length ? `${done} of ${project.tasks.length} done` : undefined} />
      {project.tasks.length > 0 && (
        <span aria-hidden className="mx-4 mb-2 flex h-1.5 gap-0.5">
          {project.tasks.map((task, i) => (
            <span key={task.id} className={cn("flex-1 rounded-full transition-colors duration-300", i < done ? "bg-emerald-500" : "bg-foreground/10")} />
          ))}
        </span>
      )}
      {project.tasks.length ? (
        <ul className="px-4">
          {project.tasks.map((task) => (
            <li key={task.id} className="group flex min-h-12 items-center gap-3 border-b border-border/70 py-1.5">
              <Checkbox
                label={<span className={cn("transition-colors", task.done && "text-muted-foreground line-through")}>{task.title}</span>}
                checked={task.done}
                onCheckedChange={(next) => {
                  setTask(project.id, task.id, next)
                  void act(api.setTaskDone(project.id, task.id, next))
                }}
                className="min-w-0 flex-1"
              />
              {task.due && !task.done && <DueLabel due={task.due} today={today} />}
              {task.who && <SwankAvatar name={members.find((member) => member.id === task.who)?.name ?? "Someone"} />}
              <IconButton small label={`Delete ${task.title}`} onClick={() => void remove(task)} className="opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100">
                <Trash2 />
              </IconButton>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState icon={<ListTodo />} title="No tasks yet" description="Write the first step below. Small steps are easier to finish." />
      )}
      <form onSubmit={add} className="flex flex-wrap items-center gap-2 p-4">
        <label className={cn(fieldClass, "min-w-48 flex-1 max-sm:basis-full")}>
          <Plus aria-hidden className="size-3.5 text-muted-foreground" />
          <input ref={field} aria-label="New task" placeholder="Add a task" value={title} onChange={(event) => setTitle(event.target.value)} className="h-9 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground" />
        </label>
        {people.length > 1 && <MenuSelect label="For" options={people.map((member) => ({ value: member.id, label: member.name }))} value={who} onValueChange={setWho} align="end" />}
        <SwankButton type="submit" loading={busy}>
          Add
        </SwankButton>
      </form>
    </Panel>
  )
}

function NoteCard({ project }: { project: Project }) {
  const [draft, setDraft] = React.useState<string>()
  const [busy, setBusy] = React.useState(false)
  const save = async () => {
    setBusy(true)
    if (await act(api.saveProject(project.id, { note: (draft ?? "").trim() }), "Note saved")) setDraft(undefined)
    setBusy(false)
  }
  return (
    <Panel>
      <PanelHeader
        title="Note"
        action={
          draft === undefined && (
            <SwankButton variant="ghost" size="sm" onClick={() => setDraft(project.note)}>
              {project.note ? "Edit" : "Write one"}
            </SwankButton>
          )
        }
      />
      <div className="px-4 pb-4 text-[13px]">
        {draft === undefined ? (
          <p className={cn("leading-5 text-pretty whitespace-pre-line", !project.note && "text-muted-foreground")}>{project.note || "What should everyone know about this client?"}</p>
        ) : (
          <>
            <TextArea label="Note" autoFocus value={draft} onValueChange={setDraft} onSubmit={() => void save()} maxLength={300} />
            <div className="mt-3 flex justify-end gap-2">
              <SwankButton onClick={() => setDraft(undefined)}>Cancel</SwankButton>
              <SwankButton variant="primary" loading={busy} onClick={() => void save()}>
                Save
              </SwankButton>
            </div>
          </>
        )}
      </div>
    </Panel>
  )
}

function LogHours({ open, onOpenChange, project }: { open: boolean; onOpenChange: (open: boolean) => void; project: Project }) {
  const [hours, setHours] = React.useState(1)
  const [busy, setBusy] = React.useState(false)
  const left = project.budget - project.hours - hours
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Log hours"
      description={`They count for this week, on ${project.name}.`}
      footer={
        <>
          <SwankButton onClick={() => onOpenChange(false)}>Cancel</SwankButton>
          <SwankButton
            variant="primary"
            loading={busy}
            onClick={async () => {
              setBusy(true)
              if (await act(api.logHours(project.id, hours), `${count(hours, "hour")} logged`)) {
                onOpenChange(false)
                setHours(1)
              }
              setBusy(false)
            }}
          >
            Log {count(hours, "hour")}
          </SwankButton>
        </>
      }
    >
      <NumberInput label="Hours" value={hours} onValueChange={setHours} min={0.5} max={24} step={0.5} hint={left < 0 ? `This goes ${count(-left, "hour")} over the budget` : `${count(left, "hour")} left after this`} />
    </Dialog>
  )
}
