"use client"

import * as React from "react"
import {
  Archive,
  Bell,
  Bus,
  CalendarDays,
  CircleDot,
  CircleUser,
  Columns3,
  Copy,
  Flag,
  ListTodo,
  Plus,
  Rows3,
  Sparkles,
  Theater,
  Trash2,
  Users,
  Wallet,
} from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { AvatarStack } from "@/components/swank/avatar"
import { Badge, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { CalendarMonth } from "@/components/swank/calendar"
import { Checkbox } from "@/components/swank/checkbox"
import { DatePicker } from "@/components/swank/date-picker"
import { Dialog } from "@/components/swank/dialog"
import { type MenuItem } from "@/components/swank/dropdown-menu"
import { EmptyState } from "@/components/swank/empty-state"
import { FilterMenu, type Filters } from "@/components/swank/filter-menu"
import { KanbanBoard, type KanbanColumn } from "@/components/swank/kanban-board"
import { NoticeBar } from "@/components/swank/notice-bar"
import { Panel } from "@/components/swank/panel"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Select } from "@/components/swank/select"
import { type Subtask, TaskCard, type TaskState } from "@/components/swank/task-card"
import { TextArea } from "@/components/swank/text-area"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { UnderlineTabs } from "@/components/swank/underline-tabs"
import { cn } from "@/lib/utils"

type Task = {
  id: string
  column: string
  title: string
  description?: string
  state: TaskState
  priority?: "Low" | "Medium" | "High"
  day: number
  people: string[]
  comments?: number
  files?: number
  subtasks: Subtask[]
}
const columns: KanbanColumn[] = [
  { id: "loose", title: "Loose ends" },
  { id: "script", title: "Script", tone: "amber" },
  { id: "stage", title: "Stage", tone: "blue" },
  { id: "house", title: "Front of house", tone: "green" },
]
const subs = (list: string[], done: number): Subtask[] => list.map((label, i) => ({ id: String(i), label, done: i < done }))
const names = { r: "Ruth Calder", i: "Idris Bello", s: "Saskia Moon", j: "Jonah Pike", w: "Wren Ekwueme" }
const task = (id: number, column: string, title: string, state: TaskState, day: number, people: string, rest: Partial<Task> = {}): Task => ({
  id: String(id),
  column,
  title,
  state,
  day,
  people: [...people].map((key) => names[key as "r"]),
  subtasks: [],
  ...rest,
})
const first: Task[] = [
  task(1, "loose", "Find the missing fox mask", "To do", 4, "sw", {
    description: "Last seen in the van after the school tour.",
    files: 1,
    subtasks: subs(["Search the van", "Call the school", "Ask the mask maker"], 1),
  }),
  task(2, "loose", "Return the borrowed fog machine", "To do", 12, "j", {
    priority: "Low",
    description: "The dance studio needs it back clean and with a full tank.",
  }),
  task(3, "loose", "Name the lighthouse cat", "To do", 14, "", { priority: "Low", comments: 11 }),
  task(4, "script", "Cut the storm scene to six minutes", "Done", 2, "ri", { description: "It ran for nine at the last read-through.", files: 2 }),
  task(5, "script", "Read-through with the full cast", "Done", 5, "i", {
    priority: "Medium",
    files: 1,
    subtasks: subs(["Print scripts", "Bring soup", "Time each act"], 3),
  }),
  task(6, "script", "Rewrite the keeper’s last speech", "In progress", 8, "r", { priority: "High", comments: 6 }),
  task(7, "stage", "Paint the night sky backdrop", "Done", 7, "s", { comments: 3, files: 4 }),
  task(8, "stage", "Spiral stairs that hold two actors", "In review", 13, "sj", {
    priority: "High",
    description: "Jonah jumped on it. It held. The railing still wobbles.",
    comments: 19,
    files: 5,
    subtasks: subs(["Frame", "Steps", "Railing", "Safety check"], 2),
  }),
  task(9, "stage", "Wave machine, quieter this time", "In progress", 15, "j", { priority: "Medium" }),
  task(10, "house", "Seat map for the matinee", "In progress", 19, "w", {
    priority: "High",
    subtasks: subs(["Wheelchair places", "School groups", "Press seats", "Standing room"], 1),
  }),
  task(11, "house", "Order oranges for the interval", "Planning", 21, "wr", { comments: 2 }),
  task(12, "house", "Program booklet", "Planning", 26, "i", {
    priority: "Medium",
    subtasks: subs(["Cast photos", "Director’s letter", "Print run"], 0),
  }),
]
const month = new Date(2027, 0, 1)
const dateOf = (day: number) => new Date(2027, 0, day).toLocaleDateString("en-US", { month: "long", day: "numeric" })
const sections: NavSection[] = [
  {
    items: [
      { label: "Ask Bunting", icon: Sparkles },
      { label: "Messages", icon: Bell, badge: 4 },
      { label: "On my list", icon: CircleUser },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "Calendar", icon: CalendarDays },
      { label: "People", icon: Users },
      { label: "Budget", icon: Wallet },
    ],
  },
  {
    label: "Productions",
    items: [
      { label: "Main stage", icon: Theater, items: [{ label: "The Lighthouse" }, { label: "Paper Boats" }, { label: "Summer revue" }] },
      { label: "School tour", icon: Bus, items: [{ label: "Fox and Crow" }, { label: "Workshops" }] },
      { label: "Archive", icon: Archive },
    ],
  },
]
type View = "list" | "board" | "calendar"

export function TaskBoard() {
  const [tasks, setTasks] = React.useState(first)
  const [active, setActive] = React.useState("The Lighthouse")
  const [view, setView] = React.useState<View>("board")
  const [filters, setFilters] = React.useState<Filters>({})
  const [notice, setNotice] = React.useState(true)
  const [asking, setAsking] = React.useState(false)
  const [answer, setAnswer] = React.useState<{ question: string; found: Task[] }>()
  const [draft, setDraft] = React.useState<{ title: string; column: string; day: number; priority: "Low" | "Medium" | "High" }>()
  const [open, setOpen] = React.useState<string>()
  const current = tasks.find((entry) => entry.id === open)
  const shown = tasks.filter(
    (entry) =>
      (active !== "On my list" || entry.people.includes("Ruth Calder")) &&
      (!filters.Status?.length || filters.Status.includes(entry.state)) &&
      (!filters.Priority?.length || filters.Priority.includes(entry.priority ?? "None")) &&
      (!filters.Person?.length || entry.people.some((name) => filters.Person.includes(name)))
  )
  const patch = (id: string, change: Partial<Task>) => setTasks((old) => old.map((entry) => (entry.id === id ? { ...entry, ...change } : entry)))
  const ask = (question: string) => {
    const text = question.toLowerCase()
    const people = Object.values(names).filter((name) => text.includes(name.split(" ")[0].toLowerCase()))
    setAnswer({
      question,
      found: tasks.filter(
        (entry) =>
          entry.state !== "Done" &&
          (people.length
            ? people.some((name) => entry.people.includes(name))
            : text.includes("nobody")
              ? entry.people.length === 0
              : text.includes("urgent") || text.includes("high")
                ? entry.priority === "High"
                : entry.day <= 8)
      ),
    })
  }
  const menu = (entry: Task): MenuItem[] => [
    {
      label: "Set status",
      icon: <CircleDot />,
      items: (["To do", "Planning", "In progress", "In review", "Done"] as const).map((state) => ({
        label: state,
        checked: entry.state === state,
        onSelect: () => patch(entry.id, { state }),
      })),
    },
    { label: "Duplicate", icon: <Copy />, onSelect: () => setTasks([...tasks, { ...entry, id: crypto.randomUUID(), title: `${entry.title} copy` }]) },
    "separator",
    {
      label: "Delete",
      icon: <Trash2 />,
      danger: true,
      onSelect: () => {
        setTasks(tasks.filter((other) => other.id !== entry.id))
        toast("Task deleted", { action: { label: "Undo", onClick: () => setTasks(tasks) } })
      },
    },
  ]
  const card = (entry: Task) => (
    <TaskCard
      {...entry}
      due={dateOf(entry.day)}
      onSubtask={(id, done) => patch(entry.id, { subtasks: entry.subtasks.map((sub) => (sub.id === id ? { ...sub, done } : sub)) })}
      onOpen={() => setOpen(entry.id)}
      menu={menu(entry)}
    />
  )
  const select = (label: string) => {
    if (label === "Ask Bunting") return setAsking(true)
    setActive(label)
    if (label === "Calendar") setView("calendar")
  }
  return (
    <AppShell
      variant="inset"
      sidebar={
        <AppSidebar
          workspace={{ name: "Bunting", mark: <Flag />, tint: "bg-rose-600" }}
          sections={sections}
          active={active}
          onSelect={select}
          user={{ name: "Ruth Calder", detail: "Director" }}
        />
      }
      title={<Breadcrumb items={["Productions", active]} />}
      actions={
        <>
          <AvatarStack names={Object.values(names)} max={3} className="max-sm:hidden" />
          <ThemeToggle />
          <SwankButton variant="primary" size="sm" onClick={() => setDraft({ title: "", column: "loose", day: 15, priority: "Medium" })}>
            <Plus />
            New task
          </SwankButton>
        </>
      }
    >
      {active !== "The Lighthouse" && active !== "On my list" && (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<ListTodo />}
            title={`${active} goes here`}
            description="This screen shows one production. Put your own page behind this link."
            action={
              <SwankButton size="sm" onClick={() => setActive("The Lighthouse")}>
                Back to The Lighthouse
              </SwankButton>
            }
          />
        </div>
      )}
      <div hidden={active !== "The Lighthouse" && active !== "On my list"} className="flex min-h-full flex-col p-4 sm:p-6 [&[hidden]]:hidden">
        <h1 className="text-xl font-semibold tracking-[-0.02em]">{active}</h1>
        <p className="text-[13px] text-muted-foreground">
          Opening night is January 30. {tasks.filter((entry) => entry.state !== "Done").length} jobs to go before the curtain.
        </p>
        <NoticeBar
          open={notice}
          className="mt-5"
          tag={
            <>
              <Sparkles />
              Just added
            </>
          }
          onClose={() => setNotice(false)}
          action={
            <SwankButton size="sm" variant="primary" onClick={() => setAsking(true)}>
              Open it
            </SwankButton>
          }
        >
          <strong>Bunting can look things up.</strong> Ask what has to happen first, what is urgent, or what one person is building.
        </NoticeBar>
        <UnderlineTabs
          className="mt-4 max-sm:flex-wrap max-sm:pb-2"
          label="View"
          value={view}
          onValueChange={setView}
          tabs={[
            { value: "list", label: "List", icon: <Rows3 /> },
            { value: "board", label: "Board", icon: <Columns3 /> },
            { value: "calendar", label: "Calendar", icon: <CalendarDays /> },
          ]}
          trailing={
            <FilterMenu
              groups={[
                { name: "Status", options: ["To do", "Planning", "In progress", "In review", "Done"] },
                { name: "Priority", options: ["High", "Medium", "Low", "None"] },
                { name: "Person", options: Object.values(names) },
              ]}
              value={filters}
              onValueChange={setFilters}
            />
          }
        />
        <div className="mt-4 flex min-h-0 flex-1 flex-col">
          {view === "board" && (
            <KanbanBoard
              className="flex-1 *:min-w-60"
              label="Tasks"
              columns={columns}
              cards={shown}
              onCardsChange={(cards) => setTasks([...cards, ...tasks.filter((entry) => !shown.includes(entry))])}
              onAdd={(column) => setDraft({ title: "", column, day: 15, priority: "Medium" })}
              cardLabel={(entry) => entry.title}
              renderCard={card}
            />
          )}
          {view === "list" && (
            <div className="space-y-5">
              {columns.map((column) => {
                const list = shown.filter((entry) => entry.column === column.id)
                return (
                  list.length > 0 && (
                    <section key={column.id}>
                      <h2 className="mb-2 flex items-center gap-2 text-[13px] font-medium">
                        <span aria-hidden className={cn("size-2 rounded-full", tones[column.tone ?? "gray"].solid)} />
                        {column.title}
                        <span className="font-normal text-muted-foreground">{list.length}</span>
                      </h2>
                      <Panel>
                        <ul className="divide-y divide-border/70 text-[13px]">
                          {list.map((entry) => (
                            <li key={entry.id} className="flex h-11 items-center gap-3 px-3">
                              <Checkbox
                                label={<span className="sr-only">Done: {entry.title}</span>}
                                checked={entry.state === "Done"}
                                onCheckedChange={(done) => patch(entry.id, { state: done ? "Done" : "To do" })}
                              />
                              <button
                                type="button"
                                onClick={() => setOpen(entry.id)}
                                className={cn(
                                  "min-w-0 flex-1 truncate rounded-sm text-left font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring",
                                  entry.state === "Done" && "text-muted-foreground line-through"
                                )}
                              >
                                {entry.title}
                              </button>
                              <Badge className="max-sm:hidden" tone={entry.priority === "High" ? "red" : "gray"}>
                                {entry.priority ?? "None"}
                              </Badge>
                              <span className="w-20 text-right text-xs text-muted-foreground">{dateOf(entry.day)}</span>
                              <AvatarStack names={entry.people} size="size-5 text-[8px]" className="w-14 justify-end max-sm:hidden" />
                            </li>
                          ))}
                        </ul>
                      </Panel>
                    </section>
                  )
                )
              })}
            </div>
          )}
          {view === "calendar" && (
            <div className="overflow-x-auto">
              <CalendarMonth
                className="min-w-[640px]"
                month={month}
                events={shown.map((entry) => ({
                  id: entry.id,
                  title: entry.title,
                  start: new Date(2027, 0, entry.day),
                  end: new Date(2027, 0, entry.day, 23, 59),
                  tone: columns.find((column) => column.id === entry.column)?.tone,
                }))}
                onSelect={(event) => setOpen(event.id)}
                onPickDay={(date) => setDraft({ title: "", column: "loose", day: date.getMonth() === 0 ? date.getDate() : 15, priority: "Medium" })}
              />
            </div>
          )}
          {shown.length === 0 && view !== "calendar" && (
            <EmptyState icon={<ListTodo />} title="No tasks match" action={<SwankButton onClick={() => setFilters({})}>Clear filters</SwankButton>} />
          )}
        </div>
      </div>
      <Dialog
        open={Boolean(draft)}
        onOpenChange={(value) => !value && setDraft(undefined)}
        title="New task"
        footer={
          <>
            <SwankButton onClick={() => setDraft(undefined)}>Cancel</SwankButton>
            <SwankButton
              variant="primary"
              disabled={!draft?.title.trim()}
              onClick={() => {
                if (!draft) return
                setTasks([...tasks, task(Date.now(), draft.column, draft.title.trim(), "To do", draft.day, "r", { priority: draft.priority })])
                setDraft(undefined)
                toast("Task added", { tone: "success" })
              }}
            >
              Add task
            </SwankButton>
          </>
        }
      >
        {draft && (
          <div className="space-y-4">
            <TextField label="Title" value={draft.title} onValueChange={(title) => setDraft({ ...draft, title })} />
            <Select
              label="Column"
              options={columns.map((column) => ({ value: column.id, label: column.title }))}
              value={draft.column}
              onValueChange={(column) => setDraft({ ...draft, column })}
            />
            <DatePicker
              label="Due"
              value={new Date(2027, 0, draft.day)}
              min={new Date(2027, 0, 1)}
              max={new Date(2027, 0, 31)}
              onValueChange={(date) => date && setDraft({ ...draft, day: date.getDate() })}
            />
            <SegmentedControl
              label="Priority"
              options={["Low", "Medium", "High"]}
              value={draft.priority}
              onValueChange={(priority) => setDraft({ ...draft, priority })}
            />
          </div>
        )}
      </Dialog>
      <Dialog
        open={Boolean(current)}
        onOpenChange={(value) => !value && setOpen(undefined)}
        title={current?.title ?? ""}
        footer={
          <>
            <SwankButton onClick={() => setOpen(undefined)}>Close</SwankButton>
            {current && (
              <SwankButton
                variant="primary"
                onClick={() => {
                  patch(current.id, { state: current.state === "Done" ? "To do" : "Done" })
                  setOpen(undefined)
                }}
              >
                {current.state === "Done" ? "Open again" : "Mark as done"}
              </SwankButton>
            )}
          </>
        }
      >
        {current && (
          <div className="space-y-4 text-[13px]">
            <TextArea
              label="Description"
              optional
              value={current.description ?? ""}
              onValueChange={(description) => patch(current.id, { description })}
            />
            <Select
              label="Status"
              options={(["To do", "Planning", "In progress", "In review", "Done"] as const).map((value) => ({ value, label: value }))}
              value={current.state}
              onValueChange={(state) => patch(current.id, { state: state as TaskState })}
            />
            {current.subtasks.length > 0 && (
              <ul className="space-y-2">
                {current.subtasks.map((sub) => (
                  <li key={sub.id}>
                    <Checkbox
                      label={sub.label}
                      checked={sub.done}
                      onCheckedChange={(done) =>
                        patch(current.id, { subtasks: current.subtasks.map((other) => (other.id === sub.id ? { ...other, done } : other)) })
                      }
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Dialog>
      <Dialog open={asking} onOpenChange={setAsking} title="Ask Bunting" description="It reads this board and nothing else.">
        <div className="space-y-4 text-[13px]">
          <PromptComposer placeholder="What has to happen first?" onSend={ask} />
          {answer ? (
            <div role="status">
              <p className="font-medium">{answer.question}</p>
              <p className="mt-1 text-muted-foreground">
                {answer.found.length
                  ? `${answer.found.length} open ${answer.found.length === 1 ? "task fits" : "tasks fit"}.`
                  : "Nothing open fits. Nice."}
              </p>
              <ul className="mt-3 divide-y divide-border/70 rounded-xl ring-1 ring-border">
                {answer.found.slice(0, 5).map((entry) => (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setAsking(false)
                        setOpen(entry.id)
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="font-medium">{entry.title}</span>
                      <span className="text-xs text-muted-foreground">{dateOf(entry.day)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {["What has to happen first?", "What is Saskia building?", "What is urgent?", "What has nobody on it?"].map((text) => (
                <SwankButton key={text} size="sm" onClick={() => ask(text)}>
                  {text}
                </SwankButton>
              ))}
            </div>
          )}
        </div>
      </Dialog>
      <Toaster />
    </AppShell>
  )
}
