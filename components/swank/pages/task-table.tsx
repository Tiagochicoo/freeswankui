"use client"

import * as React from "react"
import { CalendarDays, Check, Columns3, Flag, List, ListChecks, Plus, Search, SearchX, Table2, Trash2 } from "lucide-react"

import { Breadcrumb } from "@/components/swank/app-shell"
import { AvatarStack, SwankAvatar } from "@/components/swank/avatar"
import { Badge, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { Disclosure } from "@/components/swank/collapse"
import { DataTable } from "@/components/swank/data-table"
import { DatePicker } from "@/components/swank/date-picker"
import { EmptyState } from "@/components/swank/empty-state"
import { FilterMenu, type Filters } from "@/components/swank/filter-menu"
import { KanbanBoard } from "@/components/swank/kanban-board"
import { Panel } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Select } from "@/components/swank/select"
import { SideSheet } from "@/components/swank/side-sheet"
import { TextArea } from "@/components/swank/text-area"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Task = {
  id: string
  title: string
  phase: string
  who: string
  due: Date
  priority: "Low" | "Medium" | "High"
  column: "todo" | "doing" | "done"
  notes: string
}
const today = new Date(2026, 11, 30)
const phases = ["Discovery", "Prototype", "Launch"]
const people = ["Ana Beck", "Idris Kaplan", "Leela Varma", "Ryo Tanabe", "Mina Okoye"]
const priorities = ["High", "Medium", "Low"] as const
const first: Task[] = (
  [
    ["Test team permissions", 0, 0, 4, "High", "doing", "Owners, editors and guests. Try removing the last owner."],
    ["Draft help center links", 0, 3, -2, "Medium", "todo", "Support sent the ten most asked questions."],
    ["Plan the referral flow", 0, 1, 6, "Medium", "todo", ""],
    ["Write billing emails", 0, 2, 10, "Low", "todo", ""],
    ["Interview five clients", 0, 4, -8, "High", "done", "Notes are in the shared folder."],
    ["Map the sign-up steps", 0, 0, -5, "Medium", "done", ""],
    ["Sketch empty states", 1, 0, 13, "Medium", "doing", "Projects, files and messages."],
    ["Build usage dashboard", 1, 1, 15, "High", "doing", "Start with storage and seats. Requests can wait."],
    ["Polish the pricing page", 1, 3, 17, "Low", "todo", ""],
    ["Make forms work by keyboard", 1, 2, 18, "High", "todo", ""],
    ["Pick the icon set", 1, 4, -1, "Low", "done", ""],
    ["Update the invite window", 2, 2, 21, "Medium", "todo", ""],
    ["Plan dark mode colors", 2, 0, 22, "High", "todo", ""],
    ["Record a product tour", 2, 4, 24, "Low", "todo", "Two minutes, no voice-over."],
    ["Move the first ten clients", 2, 1, 27, "High", "todo", "Agree on a day with each of them."],
  ] as [string, number, number, number, Task["priority"], Task["column"], string][]
).map(([title, phase, who, days, priority, column, notes], i) => ({
  id: String(i),
  title,
  phase: phases[phase],
  who: people[who],
  due: new Date(2026, 11, 30 + days),
  priority,
  column,
  notes,
}))
const tone = { Low: "gray", Medium: "amber", High: "red" } as const
const columns = [
  { id: "todo", title: "To do" },
  { id: "doing", title: "In progress", tone: "blue" },
  { id: "done", title: "Done", tone: "green" },
] as const
const state = {
  todo: { label: "To do", tone: "gray" },
  doing: { label: "In progress", tone: "blue" },
  done: { label: "Done", tone: "green" },
} as const

const views = [
  ["List", List],
  ["Table", Table2],
  ["Board", Columns3],
] as const

const short = (date: Date) => date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
const late = (task: Task) => task.column !== "done" && task.due < today

function Due({ task, className }: { task: Task; className?: string }) {
  return (
    <span
      className={cn(
        "text-xs whitespace-nowrap tabular-nums",
        late(task) ? "font-medium text-red-700 dark:text-red-400" : "text-muted-foreground",
        className
      )}
    >
      {short(task.due)}
      {late(task) && <span className="sr-only">, late</span>}
    </span>
  )
}

export function TaskTable() {
  const [tasks, setTasks] = React.useState(first)
  const [view, setView] = React.useState<(typeof views)[number][0]>("List")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [query, setQuery] = React.useState("")
  const [filters, setFilters] = React.useState<Filters>({})
  const [draft, setDraft] = React.useState<Task>()
  const [open, setOpen] = React.useState(false)
  const isNew = draft && !tasks.some((task) => task.id === draft.id)

  const has = (group: string, value: string) => !filters[group]?.length || filters[group].includes(value)
  const shown = tasks.filter(
    (task) => task.title.toLowerCase().includes(query.trim().toLowerCase()) && has("Owner", task.who) && has("Priority", task.priority)
  )
  const narrowed = shown.length < tasks.length
  const done = tasks.filter((task) => task.column === "done").length

  const change = (id: string, next: Partial<Task>) => setTasks(tasks.map((task) => (task.id === id ? { ...task, ...next } : task)))
  const edit = (next: Partial<Task>) => {
    if (!draft) return
    setDraft({ ...draft, ...next })
    if (!isNew) change(draft.id, next)
  }
  const show = (task: Task) => {
    setDraft(task)
    setOpen(true)
  }
  const blank = (next: Partial<Task> = {}): Task => ({
    id: crypto.randomUUID(),
    title: "",
    phase: phases[0],
    who: people[0],
    due: new Date(2027, 0, 30),
    priority: "Medium",
    column: "todo",
    notes: "",
    ...next,
  })
  const add = () => {
    if (!draft?.title.trim()) return
    setTasks([...tasks, { ...draft, title: draft.title.trim() }])
    setOpen(false)
    toast("Task added", { tone: "success", description: draft.phase })
  }
  const remove = (ids: string[]) => {
    const before = tasks
    setTasks(tasks.filter((task) => !ids.includes(task.id)))
    setSelected(new Set())
    setOpen(false)
    toast(ids.length === 1 ? "Task deleted" : `${ids.length} tasks deleted`, { action: { label: "Undo", onClick: () => setTasks(before) } })
  }
  const nothing = (
    <EmptyState
      icon={<SearchX />}
      title="No task fits"
      description="Try another word, or clear the filters."
      action={
        <SwankButton
          size="sm"
          onClick={() => {
            setQuery("")
            setFilters({})
          }}
        >
          Show every task
        </SwankButton>
      }
    />
  )
  const title = (task: Task, className?: string) => (
    <button
      type="button"
      onClick={() => show(task)}
      className={cn(
        "min-w-0 cursor-pointer truncate rounded text-left font-medium underline-offset-3 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring",
        task.column === "done" && "font-normal text-muted-foreground line-through",
        className
      )}
    >
      {task.title}
    </button>
  )

  return (
    <div className="flex min-h-dvh flex-col bg-background text-sm text-foreground">
      <header className="sticky top-0 z-30 flex h-13 shrink-0 items-center gap-2 border-b border-border/70 bg-background/85 px-4 text-[13px] backdrop-blur-md sm:px-6">
        <span
          aria-hidden
          className="mr-0.5 flex size-6 shrink-0 items-center justify-center rounded-[7px] bg-indigo-600 bg-linear-to-b from-white/25 to-white/0 text-white shadow-[0_1px_2px_rgb(0_0_0/0.2)]"
        >
          <ListChecks className="size-3.5" />
        </span>
        <Breadcrumb items={["Tasks", "Client portal"]} />
        <div className="ml-auto flex items-center gap-1.5">
          <AvatarStack names={people} className="mr-1.5 max-sm:hidden" />
          <SwankButton size="sm" variant="primary" onClick={() => show(blank())}>
            <Plus />
            New task
          </SwankButton>
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-6 pb-10 sm:px-6 sm:pt-8">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-[-0.02em]">Client portal</h1>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Opens to everyone on January 29.
              {tasks.some(late) && (
                <span className="font-medium text-red-700 dark:text-red-400">
                  {" "}
                  {tasks.filter(late).length} {tasks.filter(late).length === 1 ? "task is" : "tasks are"} late.
                </span>
              )}
            </p>
          </div>
          <div className="w-full text-[13px] sm:w-64">
            <p className="mb-2 flex justify-between">
              <span className="text-muted-foreground">Done</span>
              <span className="font-medium tabular-nums">
                {done} of {tasks.length}
              </span>
            </p>
            <div className="flex gap-1">
              {phases.map((phase) => {
                const list = tasks.filter((task) => task.phase === phase)
                const part = list.length ? list.filter((task) => task.column === "done").length / list.length : 0
                return (
                  <span
                    key={phase}
                    role="img"
                    aria-label={`${phase}, ${Math.round(part * 100)}% done`}
                    title={phase}
                    className="h-1.5 overflow-hidden rounded-full bg-foreground/10"
                    style={{ flex: Math.max(1, list.length) }}
                  >
                    <span
                      className="block h-full rounded-full bg-indigo-600 transition-[width] duration-500 motion-reduce:transition-none dark:bg-indigo-400"
                      style={{ width: `${part * 100}%` }}
                    />
                  </span>
                )
              })}
            </div>
          </div>
        </div>
        <div className="mt-6 mb-4 flex flex-wrap items-center gap-2">
          <SegmentedControl
            className="max-sm:w-full max-sm:[&>label]:flex-1"
            label="View"
            value={view}
            onValueChange={setView}
            options={views.map(([value, Icon]) => ({
              value,
              label: (
                <>
                  <Icon className="size-3.5" />
                  {value}
                </>
              ),
            }))}
          />
          <label className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg px-2.5 text-[13px] ring-1 ring-border focus-within:ring-2 focus-within:ring-ring sm:ml-auto sm:max-w-56 dark:bg-input/30 pointer-coarse:h-10">
            <Search aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
            <input
              aria-label="Search tasks"
              placeholder="Search tasks"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent outline-none pointer-coarse:text-base"
            />
          </label>
          <FilterMenu
            groups={[
              { name: "Owner", options: people },
              { name: "Priority", options: [...priorities] },
            ]}
            value={filters}
            onValueChange={setFilters}
          />
        </div>

        {view === "List" &&
          (shown.length ? (
            <Panel className="divide-y divide-border/70 overflow-hidden">
              {phases.map((phase) => {
                const list = shown.filter((task) => task.phase === phase)
                if (narrowed && !list.length) return null
                return (
                  <Disclosure
                    key={phase}
                    defaultOpen
                    className="[&>button]:rounded-none [&>button]:bg-muted/40 [&>button]:px-4 [&>button]:py-2.5"
                    title={<span className="font-medium">{phase}</span>}
                    aside={`${list.filter((task) => task.column === "done").length} of ${list.length} done`}
                  >
                    <ul className="divide-y divide-border/60 border-t border-border/70">
                      {list.map((task) => (
                        <li key={task.id} className="flex min-h-11 items-center gap-3 px-4 transition-colors hover:bg-muted/35">
                          <Checkbox
                            className="shrink-0 gap-0 [&>span]:mt-0 pointer-coarse:-m-3 pointer-coarse:p-3"
                            aria-label={`${task.title}, done`}
                            label={null}
                            checked={task.column === "done"}
                            onCheckedChange={(value) => change(task.id, { column: value ? "done" : "todo" })}
                          />
                          {title(task, "py-1")}
                          {task.notes && <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground max-lg:hidden">{task.notes}</span>}
                          <span className="ml-auto flex shrink-0 items-center gap-3">
                            {task.column === "doing" && (
                              <Badge tone="blue" className="max-sm:hidden">
                                In progress
                              </Badge>
                            )}
                            <Flag
                              aria-label={`${task.priority} priority`}
                              className={cn(
                                "size-3.5",
                                tones[tone[task.priority]].text,
                                task.priority === "High" && "fill-current",
                                task.column === "done" && "opacity-40"
                              )}
                            />
                            <Due task={task} className="w-11 text-right" />
                            <SwankAvatar name={task.who} className="size-6" />
                          </span>
                        </li>
                      ))}
                      {!narrowed && (
                        <li className="group flex min-h-11 items-center gap-3 px-4 text-muted-foreground focus-within:bg-muted/35">
                          <Plus aria-hidden className="size-4" />
                          <input
                            aria-label={`Add a task to ${phase}`}
                            placeholder="Add a task"
                            className="h-11 min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground pointer-coarse:text-base"
                            onKeyDown={(event) => {
                              const text = event.currentTarget.value.trim()
                              if (event.key !== "Enter" || !text) return
                              setTasks([...tasks, blank({ title: text, phase })])
                              event.currentTarget.value = ""
                            }}
                          />
                          <span className="text-xs opacity-0 transition-opacity group-focus-within:opacity-100 max-sm:hidden">Enter adds it</span>
                        </li>
                      )}
                    </ul>
                  </Disclosure>
                )
              })}
            </Panel>
          ) : (
            <Panel>{nothing}</Panel>
          ))}

        {view === "Table" && (
          <DataTable
            label="Tasks"
            noun="tasks"
            rows={shown}
            getRowId={(row) => row.id}
            getRowLabel={(row) => row.title}
            selected={selected}
            onSelectedChange={setSelected}
            defaultSort={{ id: "due" }}
            empty={nothing}
            actions={
              <>
                <SwankButton
                  size="sm"
                  onClick={() => {
                    setTasks(tasks.map((task) => (selected.has(task.id) ? { ...task, column: "done" } : task)))
                    setSelected(new Set())
                  }}
                >
                  <Check />
                  Mark done
                </SwankButton>
                <SwankButton size="sm" onClick={() => remove([...selected])}>
                  <Trash2 />
                  Delete
                </SwankButton>
              </>
            }
            columns={[
              {
                id: "title",
                header: "Task",
                sortValue: (row) => row.title,
                className: "max-sm:w-full max-sm:max-w-0",
                cell: (row) => title(row, "block max-w-full"),
              },
              {
                id: "state",
                header: "Status",
                className: "max-sm:hidden",
                sortValue: (row) => ["todo", "doing", "done"].indexOf(row.column),
                cell: (row) => (
                  <Badge appearance="outline" tone={state[row.column].tone}>
                    {state[row.column].label}
                  </Badge>
                ),
              },
              { id: "phase", header: "Phase", className: "max-md:hidden", sortValue: (row) => phases.indexOf(row.phase), cell: (row) => row.phase },
              {
                id: "who",
                header: "Owner",
                className: "max-md:hidden",
                sortValue: (row) => row.who,
                cell: (row) => (
                  <span className="flex items-center gap-2">
                    <SwankAvatar aria-hidden name={row.who} className="size-5" />
                    {row.who}
                  </span>
                ),
              },
              {
                id: "priority",
                header: "Priority",
                sortValue: (row) => priorities.indexOf(row.priority),
                cell: (row) => <Badge tone={tone[row.priority]}>{row.priority}</Badge>,
              },
              { id: "due", header: "Due", align: "end", className: "pr-4", sortValue: (row) => row.due.getTime(), cell: (row) => <Due task={row} /> },
            ]}
          />
        )}

        {view === "Board" && (
          <KanbanBoard
            className="flex-1 max-sm:-mx-4 max-sm:w-auto max-sm:px-4 max-sm:[&>*]:min-w-[78vw]"
            label="Tasks"
            columns={[...columns]}
            cards={shown}
            // The filtered ones are not on the board, so put them back.
            onCardsChange={(next) => setTasks([...next, ...tasks.filter((task) => !shown.includes(task))])}
            cardLabel={(task) => task.title}
            onAdd={(column) => show(blank({ column: column as Task["column"] }))}
            renderCard={(task) => (
              <>
                <p className="text-xs text-muted-foreground">{task.phase}</p>
                {title(task, "mt-1 whitespace-normal")}
                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Badge tone={tone[task.priority]}>{task.priority}</Badge>
                  <CalendarDays aria-hidden className="ml-1 size-3.5" />
                  <Due task={task} className="-ml-0.5" />
                  <SwankAvatar name={task.who} className="ml-auto size-6" />
                </div>
              </>
            )}
          />
        )}
      </main>

      <SideSheet
        open={open}
        onOpenChange={setOpen}
        title={isNew ? "New task" : "Task"}
        description={draft && `${draft.phase}, ${state[draft.column].label.toLowerCase()}`}
        footer={
          isNew ? (
            <>
              <SwankButton onClick={() => setOpen(false)}>Cancel</SwankButton>
              <SwankButton variant="primary" disabled={!draft?.title.trim()} onClick={add}>
                Add task
              </SwankButton>
            </>
          ) : (
            <>
              <SwankButton variant="ghost" className="mr-auto" onClick={() => draft && remove([draft.id])}>
                <Trash2 />
                Delete
              </SwankButton>
              <SwankButton variant="primary" onClick={() => setOpen(false)}>
                Done
              </SwankButton>
            </>
          )
        }
      >
        {draft && (
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (isNew) add()
              else setOpen(false)
            }}
          >
            <TextField label="Task" value={draft.title} onValueChange={(value) => edit({ title: value })} />
            <TextArea label="Notes" value={draft.notes} onValueChange={(notes) => edit({ notes })} placeholder="What should they know?" />
            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Status"
                value={draft.column}
                options={columns.map((column) => ({ value: column.id, label: column.title }))}
                onValueChange={(column) => edit({ column: column as Task["column"] })}
              />
              <Select
                label="Priority"
                value={draft.priority}
                options={priorities.map((value) => ({ value, label: value }))}
                onValueChange={(priority) => edit({ priority: priority as Task["priority"] })}
              />
              <Select
                label="Owner"
                value={draft.who}
                options={people.map((value) => ({ value, label: value }))}
                onValueChange={(who) => edit({ who })}
              />
              <Select
                label="Phase"
                value={draft.phase}
                options={phases.map((value) => ({ value, label: value }))}
                onValueChange={(phase) => edit({ phase })}
              />
            </div>
            <DatePicker label="Due" value={draft.due} onValueChange={(due) => due && edit({ due })} />
          </form>
        )}
      </SideSheet>
      <Toaster />
    </div>
  )
}
