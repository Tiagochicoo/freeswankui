"use client"

import * as React from "react"
import { Columns3, Flag, List, Table2 } from "lucide-react"

import { Breadcrumb } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { Badge, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { DataTable } from "@/components/swank/data-table"
import { KanbanBoard } from "@/components/swank/kanban-board"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

type Task = {
  id: string
  title: string
  phase: string
  who: string
  due: string
  priority: "Low" | "Medium" | "High"
  column: "todo" | "doing" | "done"
}
const first: Task[] = [
  ["Test team permissions", "Discovery", "Ana Beck", "Jan 3", "High", "doing"],
  ["Plan the referral flow", "Discovery", "Idris Kaplan", "Jan 5", "Medium", "todo"],
  ["Write billing emails", "Discovery", "Leela Varma", "Jan 9", "Low", "todo"],
  ["Draft help center links", "Discovery", "Ryo Tanabe", "Dec 28", "Medium", "done"],
  ["Sketch empty states", "Prototype", "Ana Beck", "Jan 12", "Medium", "doing"],
  ["Build usage dashboard", "Prototype", "Idris Kaplan", "Jan 14", "High", "doing"],
  ["Polish the pricing page", "Prototype", "Ryo Tanabe", "Jan 16", "Low", "todo"],
  ["Update the invite window", "Launch", "Leela Varma", "Jan 20", "Medium", "todo"],
  ["Plan dark mode colors", "Launch", "Ana Beck", "Jan 21", "High", "todo"],
  ["Record a product tour", "Launch", "Mina Okoye", "Jan 23", "Low", "todo"],
].map(([title, phase, who, due, priority, column], i) => ({ id: String(i), title, phase, who, due, priority, column }) as Task)
const tone = { Low: "gray", Medium: "amber", High: "red" } as const
const columns = [
  { id: "todo", title: "To do" },
  { id: "doing", title: "In progress", tone: "blue" },
  { id: "done", title: "Done", tone: "green" },
] as const

export function TaskTable() {
  const [tasks, setTasks] = React.useState(first)
  const [view, setView] = React.useState<"List" | "Table" | "Board">("List")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [draft, setDraft] = React.useState("")
  const toggle = (id: string, done: boolean) => setTasks(tasks.map((task) => (task.id === id ? { ...task, column: done ? "done" : "todo" } : task)))
  return (
    <div className="min-h-dvh bg-background text-sm text-foreground">
      <header className="flex flex-wrap items-center gap-2 border-b border-border/70 px-4 py-2.5 sm:px-6">
        <Breadcrumb items={["Tasks", "Client portal"]} />
        <SegmentedControl
          className="sm:ml-6"
          label="View"
          value={view}
          onValueChange={setView}
          options={[
            {
              value: "List",
              label: (
                <>
                  <List className="size-3.5" />
                  List
                </>
              ),
            },
            {
              value: "Table",
              label: (
                <>
                  <Table2 className="size-3.5" />
                  Table
                </>
              ),
            },
            {
              value: "Board",
              label: (
                <>
                  <Columns3 className="size-3.5" />
                  Board
                </>
              ),
            },
          ]}
        />
        <form
          className="ml-auto flex gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            if (!draft.trim()) return
            setTasks([
              {
                id: crypto.randomUUID(),
                title: draft.trim(),
                phase: "Discovery",
                who: "Mina Okoye",
                due: "Jan 30",
                priority: "Medium",
                column: "todo",
              },
              ...tasks,
            ])
            setDraft("")
          }}
        >
          <input
            aria-label="New task"
            placeholder="New task"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="h-8 w-40 rounded-lg bg-background px-2.5 text-[13px] ring-1 ring-border outline-none focus:ring-2 focus:ring-ring dark:bg-input/30"
          />
          <SwankButton type="submit" variant="primary">
            Add
          </SwankButton>
        </form>
        <ThemeToggle />
      </header>
      <main className="p-4 sm:p-6">
        {view === "List" && (
          <div className="grid gap-4 lg:grid-cols-3">
            {["Discovery", "Prototype", "Launch"].map((phase) => {
              const list = tasks.filter((task) => task.phase === phase)
              return (
                <Panel key={phase}>
                  <PanelHeader
                    title={phase}
                    action={
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {list.filter((task) => task.column === "done").length} of {list.length} done
                      </span>
                    }
                  />
                  <ul className="divide-y divide-border/70 border-t border-border/70">
                    {list.map((task) => (
                      <li key={task.id} className="flex items-center gap-2 px-4 py-2.5">
                        <Checkbox
                          className="min-w-0 flex-1"
                          label={
                            <span className={cn("font-normal", task.column === "done" && "text-muted-foreground line-through")}>{task.title}</span>
                          }
                          checked={task.column === "done"}
                          onCheckedChange={(done) => toggle(task.id, done)}
                        />
                        <Flag aria-label={`${task.priority} priority`} className={cn("size-3.5", tones[tone[task.priority]].text)} />
                        <span className="w-12 text-right text-xs text-muted-foreground">{task.due}</span>
                        <SwankAvatar name={task.who} className="size-5 text-[8px]" />
                      </li>
                    ))}
                  </ul>
                </Panel>
              )
            })}
          </div>
        )}
        {view === "Table" && (
          <DataTable
            label="Tasks"
            noun="tasks"
            rows={tasks}
            getRowId={(row) => row.id}
            getRowLabel={(row) => row.title}
            selected={selected}
            onSelectedChange={setSelected}
            columns={[
              { id: "title", header: "Task", sortValue: (row) => row.title, cell: (row) => <span className="font-medium">{row.title}</span> },
              { id: "phase", header: "Phase", sortValue: (row) => row.phase, cell: (row) => row.phase },
              { id: "who", header: "Owner", cell: (row) => row.who },
              {
                id: "priority",
                header: "Priority",
                sortValue: (row) => ["Low", "Medium", "High"].indexOf(row.priority),
                cell: (row) => <Badge tone={tone[row.priority]}>{row.priority}</Badge>,
              },
              { id: "due", header: "Due", cell: (row) => row.due },
            ]}
          />
        )}
        {view === "Board" && (
          <KanbanBoard
            className="min-h-[70dvh]"
            label="Tasks"
            columns={[...columns]}
            cards={tasks}
            onCardsChange={setTasks}
            cardLabel={(task) => task.title}
            renderCard={(task) => (
              <>
                <p className="font-medium">{task.title}</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Badge tone={tone[task.priority]}>{task.priority}</Badge>
                  {task.due}
                  <SwankAvatar name={task.who} className="ml-auto size-5 text-[8px]" />
                </div>
              </>
            )}
          />
        )}
      </main>
    </div>
  )
}
