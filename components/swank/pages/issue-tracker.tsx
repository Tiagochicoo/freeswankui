"use client"

import * as React from "react"
import {
  Anchor,
  AppWindow,
  ArrowLeft,
  
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Circle,
  CircleCheck,
  CircleDashed,
  CircleDot,
  CircleDotDashed,
  CircleUser,
  Columns3,
  FolderHeart,
  FolderInput,
  
  ListTodo,
  type LucideIcon,
  Plus,
} from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { Badge, type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { CommentBody, type ThreadComment } from "@/components/swank/comment-thread"
import { Dialog } from "@/components/swank/dialog"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { EmptyState } from "@/components/swank/empty-state"
import { FilterMenu, type Filters } from "@/components/swank/filter-menu"
import { IconButton } from "@/components/swank/icon-button"
import { KanbanBoard } from "@/components/swank/kanban-board"
import { MenuSelect } from "@/components/swank/menu-select"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { TextArea } from "@/components/swank/text-area"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Status = "Backlog" | "To do" | "In progress" | "In review" | "Done"
type Priority = "Urgent" | "High" | "Medium" | "Low"
type Issue = {
  id: number
  title: string
  status: Status
  priority: Priority
  label: string
  who: string
  when: string
  body: string
  tasks: { text: string; done: boolean }[]
  comments: ThreadComment[]
}
const statuses: { name: Status; icon: LucideIcon; className: string }[] = [
  { name: "In progress", icon: CircleDotDashed, className: "text-amber-600 dark:text-amber-400" },
  { name: "In review", icon: CircleDot, className: "text-violet-600 dark:text-violet-400" },
  { name: "To do", icon: Circle, className: "text-muted-foreground" },
  { name: "Backlog", icon: CircleDashed, className: "text-muted-foreground" },
  { name: "Done", icon: CircleCheck, className: "text-emerald-600 dark:text-emerald-400" },
]
const priorities: Priority[] = ["Urgent", "High", "Medium", "Low"]
const labels: Record<string, Tone> = { Bug: "red", Feature: "violet", Design: "blue", Speed: "amber", Docs: "green" }
const team = ["Ana Beck", "Ryo Tanabe", "Leela Varma", "Idris Kaplan"]
const seed: [number, string, Status, Priority, string, string, string][] = [
  [214, "Import stops at 10,000 rows", "In progress", "Urgent", "Bug", "Ryo Tanabe", "2h"],
  [221, "Show who is editing a cell", "In progress", "High", "Feature", "Ana Beck", "5h"],
  [209, "Make the first load faster on phones", "In progress", "Medium", "Speed", "Idris Kaplan", "1d"],
  [218, "New empty state for shared folders", "In review", "Medium", "Design", "Leela Varma", "3h"],
  [203, "Explain roles on the invite screen", "In review", "Low", "Docs", "Ana Beck", "2d"],
  [225, "Dates change when the time zone does", "To do", "High", "Bug", "Ryo Tanabe", "20m"],
  [224, "Keyboard shortcuts for the board", "To do", "Medium", "Feature", "Ana Beck", "1h"],
  [219, "Dark mode for exported charts", "To do", "Low", "Design", "Leela Varma", "1d"],
  [212, "Let people sort by last reply", "Backlog", "Low", "Feature", "Idris Kaplan", "4d"],
  [198, "Smaller download for the desktop app", "Backlog", "Medium", "Speed", "Ryo Tanabe", "1w"],
  [190, "Write a guide for first imports", "Backlog", "Low", "Docs", "Leela Varma", "2w"],
  [207, "Search misses words with accents", "Done", "High", "Bug", "Ryo Tanabe", "2d"],
  [201, "Resize the sidebar", "Done", "Low", "Feature", "Ana Beck", "3d"],
]
const firstIssues: Issue[] = seed.map(([id, title, status, priority, label, who, when]) => ({
  id,
  title,
  status,
  priority,
  label,
  who,
  when,
  body:
    id === 214
      ? "Files with more than 10,000 rows stop without a message. The upload itself finishes, so the limit is in the step that reads rows. Three customers wrote in about it this week."
      : "What happens now, what should happen instead, and how to check that it works.",
  tasks: [
    { text: "Find the cause", done: status !== "Backlog" && status !== "To do" },
    { text: "Fix it behind a switch", done: status === "In review" || status === "Done" },
    { text: "Test with a real customer file", done: status === "Done" },
  ],
  comments:
    id === 214
      ? [
          { id: "1", author: "Idris Kaplan", time: "Yesterday", body: "This blocks two renewals, so I moved it to the top." },
          {
            id: "2",
            author: "Ryo Tanabe",
            time: "2 hours ago",
            body: "Found it. We read the whole file at once and run out of memory. @Ana I will switch to reading in parts.",
          },
        ]
      : [],
}))
const sections: NavSection[] = [
  {
    items: [
      { label: "My issues", icon: CircleUser },
      { label: "All issues", icon: ListTodo },
      { label: "Board", icon: Columns3 },
    ],
  },
  {
    label: "Projects",
    items: [
      { label: "Imports", icon: FolderInput },
      { label: "Desktop app", icon: AppWindow },
      { label: "Shared folders", icon: FolderHeart },
    ],
  },
]
const bars = { Urgent: 4, High: 3, Medium: 2, Low: 1 }

export function IssueTracker() {
  const [issues, setIssues] = React.useState(firstIssues)
  const [active, setActive] = React.useState("All issues")
  const [filters, setFilters] = React.useState<Filters>({})
  const [closed, setClosed] = React.useState<Status[]>(["Done"])
  const [open, setOpen] = React.useState<number>()
  const [draft, setDraft] = React.useState<{ title: string; body: string; label: string }>()
  const root = React.useRef<HTMLDivElement>(null)
  const scope = {
    "My issues": (issue: Issue) => issue.who === "Ana Beck",
    Imports: (issue: Issue) => /import/i.test(issue.title),
    "Desktop app": (issue: Issue) => /desktop|sidebar|keyboard/i.test(issue.title),
    "Shared folders": (issue: Issue) => /folder|invite/i.test(issue.title),
  }[active]
  const shown = issues.filter(
    (issue) =>
      (!scope || scope(issue)) &&
      (
        [
          ["Label", issue.label],
          ["Priority", issue.priority],
          ["Owner", issue.who],
        ] as const
      ).every(([name, value]) => !filters[name]?.length || filters[name].includes(value))
  )
  const current = issues.find((issue) => issue.id === open)
  const patch = (id: number, change: Partial<Issue>) =>
    setIssues((old) => old.map((issue) => (issue.id === id ? { ...issue, ...change, when: "now" } : issue)))
  const create = () => {
    if (!draft?.title.trim()) return
    const id = Math.max(...issues.map((issue) => issue.id)) + 1
    setIssues([
      {
        id,
        title: draft.title.trim(),
        body: draft.body.trim() || "No description yet.",
        label: draft.label,
        status: "To do",
        priority: "Medium",
        who: "Ana Beck",
        when: "now",
        tasks: [],
        comments: [],
      },
      ...issues,
    ])
    setDraft(undefined)
    toast(`Created TUG-${id}`, { tone: "success", action: { label: "Open", onClick: () => setOpen(id) } })
  }
  const move = (event: React.KeyboardEvent) => {
    if (!["ArrowDown", "ArrowUp", "j", "k"].includes(event.key) || (event.target as HTMLElement).closest("[role=listbox], [role=menu]")) return
    const rows = [...(root.current?.querySelectorAll<HTMLElement>("[data-row]") ?? [])]
    const at = rows.indexOf(document.activeElement as HTMLElement)
    rows[Math.max(0, Math.min(rows.length - 1, at + (event.key === "ArrowDown" || event.key === "j" ? 1 : -1)))]?.focus()
    event.preventDefault()
  }
  const ids = shown.map((issue) => issue.id)
  return (
    <AppShell
      variant="inset"
      sidebar={
        <AppSidebar
          workspace={{ name: "Tugboat", mark: <Anchor />, tint: "bg-violet-600" }}
          sections={sections}
          active={active}
          onSelect={(label) => {
            setActive(label)
            setOpen(undefined)
          }}
          user={{ name: "Ana Beck", detail: "Product team" }}
        />
      }
      title={<Breadcrumb items={current ? [active, `TUG-${current.id}`] : ["Tugboat", active]} />}
      actions={
        <>
          {current && (
            <>
              <IconButton
                small
                label="Previous issue"
                disabled={ids.indexOf(current.id) <= 0}
                onClick={() => setOpen(ids[ids.indexOf(current.id) - 1])}
              >
                <ChevronUp />
              </IconButton>
              <IconButton
                small
                label="Next issue"
                disabled={ids.indexOf(current.id) === ids.length - 1}
                onClick={() => setOpen(ids[ids.indexOf(current.id) + 1])}
              >
                <ChevronDown />
              </IconButton>
            </>
          )}
          <SwankButton size="sm" variant="primary" onClick={() => setDraft({ title: "", body: "", label: "Feature" })}>
            <Plus />
            New issue
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      {current ? (
        <div className="mx-auto grid max-w-5xl content-start gap-x-8 gap-y-3 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_15rem]">
          <SwankButton variant="ghost" size="sm" className="-ml-2.5 justify-self-start lg:col-span-2" onClick={() => setOpen(undefined)}>
            <ArrowLeft />
            {active === "Board" ? "Board" : "All issues"}
          </SwankButton>
          <article className="min-w-0">
            <textarea
              aria-label="Title"
              rows={1}
              value={current.title}
              onChange={(event) => patch(current.id, { title: event.target.value })}
              className="[field-sizing:content] w-full resize-none rounded-md bg-transparent text-2xl font-semibold tracking-[-0.03em] outline-none focus:ring-2 focus:ring-ring"
            />
            <textarea
              aria-label="Description"
              value={current.body}
              onChange={(event) => patch(current.id, { body: event.target.value })}
              className="mt-3 [field-sizing:content] w-full resize-none rounded-md bg-transparent leading-6 text-foreground/85 outline-none focus:ring-2 focus:ring-ring"
            />
            <section className="mt-6">
              <h2 className="mb-2 text-[13px] font-medium">
                Tasks{" "}
                <span className="font-normal text-muted-foreground tabular-nums">
                  {current.tasks.filter((task) => task.done).length} of {current.tasks.length}
                </span>
              </h2>
              <ul className="space-y-1">
                {current.tasks.map((task, i) => (
                  <li key={i}>
                    <Checkbox
                      label={<span className={cn("font-normal", task.done && "text-muted-foreground line-through")}>{task.text}</span>}
                      checked={task.done}
                      onCheckedChange={(done) =>
                        patch(current.id, { tasks: current.tasks.map((entry, at) => (at === i ? { ...entry, done } : entry)) })
                      }
                    />
                  </li>
                ))}
              </ul>
              <AddLine label="Add a task" onAdd={(text) => patch(current.id, { tasks: [...current.tasks, { text, done: false }] })} />
            </section>
            <section className="mt-8 border-t border-border/70 pt-5">
              <h2 className="mb-4 text-[13px] font-medium">Activity</h2>
              <div className="space-y-4 text-[13px]">
                {current.comments.map((comment) => (
                  <CommentBody key={comment.id} comment={comment} />
                ))}
                {current.comments.length === 0 && <p className="text-muted-foreground">No comments yet. Say what you know.</p>}
              </div>
              <PromptComposer
                className="mt-5"
                placeholder="Leave a comment"
                onSend={(body) =>
                  patch(current.id, { comments: [...current.comments, { id: crypto.randomUUID(), author: "Ana Beck", time: "Just now", body }] })
                }
              />
            </section>
          </article>
          <aside aria-label="Details" className="text-[13px] max-lg:-order-1 max-lg:row-start-2 max-lg:flex max-lg:flex-wrap max-lg:gap-1.5 lg:space-y-1">
            <Detail label="Status">
              <StatusMenu value={current.status} onChange={(status) => patch(current.id, { status })} full />
            </Detail>
            <Detail label="Priority">
              <PriorityMenu value={current.priority} onChange={(priority) => patch(current.id, { priority })} full />
            </Detail>
            <Detail label="Owner">
              <MenuSelect
                label="Owner"
                variant="ghost"
                align="end"
                options={team.map((name) => ({ value: name, icon: <SwankAvatar name={name} className="size-4 text-[7px]" /> }))}
                value={current.who}
                onValueChange={(who) => patch(current.id, { who })}
              />
            </Detail>
            <Detail label="Label">
              <MenuSelect
                label="Label"
                variant="ghost"
                align="end"
                options={Object.keys(labels).map((name) => ({
                  value: name,
                  icon: <span className={cn("size-2 rounded-full", tones[labels[name]].solid)} />,
                }))}
                value={current.label}
                onValueChange={(label) => patch(current.id, { label })}
              />
            </Detail>
            <Detail label="Updated" className="max-lg:hidden">
              <span className="px-3 text-muted-foreground">{current.when === "now" ? "Just now" : `${current.when} ago`}</span>
            </Detail>
          </aside>
        </div>
      ) : (
        <div ref={root} onKeyDown={move}>
          <div className="sticky top-0 z-20 flex min-h-11 flex-wrap items-center gap-2 border-b border-border/70 bg-background px-4 py-1.5">
            <FilterMenu
              groups={[
                { name: "Label", options: Object.keys(labels) },
                { name: "Priority", options: priorities },
                { name: "Owner", options: team },
              ]}
              value={filters}
              onValueChange={setFilters}
            />
            <span className="ml-auto text-xs text-muted-foreground tabular-nums max-sm:hidden">{shown.length} issues</span>
          </div>
          {active === "Board" ? (
            <KanbanBoard
              className="p-4"
              label="Issues"
              columns={(["Backlog", "To do", "In progress", "In review", "Done"] as const).map((name, i) => ({
                id: name,
                title: name,
                tone: (["gray", "gray", "amber", "violet", "green"] as const)[i],
              }))}
              cards={shown.map((issue) => ({ ...issue, id: String(issue.id), column: issue.status }))}
              onCardsChange={(cards) =>
                setIssues((old) => [
                  ...cards.map((card) => ({ ...old.find((issue) => String(issue.id) === card.id)!, status: card.column as Status })),
                  ...old.filter((issue) => !shown.includes(issue)),
                ])
              }
              cardLabel={(card) => card.title}
              renderCard={(card) => (
                <button
                  type="button"
                  className="block w-full rounded-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => setOpen(Number(card.id))}
                >
                  <span className="text-xs text-muted-foreground">TUG-{card.id}</span>
                  <span className="mt-0.5 block font-medium">{card.title}</span>
                  <span className="mt-3 flex items-center gap-2">
                    <Bars level={bars[card.priority]} label={card.priority} />
                    <Badge tone={labels[card.label]}>{card.label}</Badge>
                    <SwankAvatar name={card.who} className="ml-auto size-5 text-[8px]" />
                  </span>
                </button>
              )}
            />
          ) : (
            statuses.map(({ name, icon: Icon, className }) => {
              const list = shown.filter((issue) => issue.status === name)
              const folded = closed.includes(name)
              return (
                list.length > 0 && (
                  <section key={name} aria-label={name}>
                    <button
                      type="button"
                      aria-expanded={!folded}
                      onClick={() => setClosed(folded ? closed.filter((entry) => entry !== name) : [...closed, name])}
                      className="flex h-9 w-full items-center gap-2 border-b border-border/70 bg-muted/50 px-4 text-[13px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                    >
                      <ChevronRight aria-hidden className={cn("size-3.5 text-muted-foreground transition-[rotate]", !folded && "rotate-90")} />
                      <Icon aria-hidden className={cn("size-3.5", className)} />
                      {name}
                      <span className="font-normal text-muted-foreground tabular-nums">{list.length}</span>
                    </button>
                    {!folded && (
                      <ul>
                        {list
                          .toSorted((a, b) => bars[b.priority] - bars[a.priority])
                          .map((issue) => (
                            <li
                              key={issue.id}
                              className="relative flex h-11 items-center gap-2 border-b border-border/50 px-3 text-[13px] hover:bg-muted/40 has-[[data-row]:focus-visible]:bg-brand-500/6"
                            >
                              <PriorityMenu value={issue.priority} onChange={(priority) => patch(issue.id, { priority })} />
                              <span className="w-14 shrink-0 text-xs text-muted-foreground tabular-nums max-sm:hidden">TUG-{issue.id}</span>
                              <StatusMenu value={issue.status} onChange={(status) => patch(issue.id, { status })} />
                              <button
                                data-row
                                type="button"
                                onClick={() => setOpen(issue.id)}
                                className="h-full min-w-0 flex-1 truncate rounded-md text-left font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                              >
                                {issue.title}
                              </button>
                              <Badge tone={labels[issue.label]} className="max-sm:hidden">
                                {issue.label}
                              </Badge>
                              <SwankAvatar name={issue.who} className="size-5 text-[8px]" />
                              <span className="w-8 text-right text-xs text-muted-foreground tabular-nums">{issue.when}</span>
                            </li>
                          ))}
                      </ul>
                    )}
                  </section>
                )
              )
            })
          )}
          {active !== "Board" && shown.length === 0 && (
            <EmptyState
              className="py-24"
              icon={<ListTodo />}
              title="No issues here"
              description="Clear a filter or create the first one."
              action={<SwankButton onClick={() => setFilters({})}>Clear filters</SwankButton>}
            />
          )}
        </div>
      )}
      <Dialog
        open={Boolean(draft)}
        onOpenChange={(value) => !value && setDraft(undefined)}
        title="New issue"
        footer={
          <>
            <SwankButton onClick={() => setDraft(undefined)}>Cancel</SwankButton>
            <SwankButton variant="primary" disabled={!draft?.title.trim()} onClick={create}>
              Create issue
            </SwankButton>
          </>
        }
      >
        {draft && (
          <div className="space-y-4">
            <TextField
              autoFocus
              label="Title"
              placeholder="What needs to change?"
              value={draft.title}
              onValueChange={(title) => setDraft({ ...draft, title })}
            />
            <TextArea label="Description" optional value={draft.body} onValueChange={(body) => setDraft({ ...draft, body })} />
            <SegmentedControl
              label="Label"
              options={Object.keys(labels)}
              value={draft.label}
              onValueChange={(label) => setDraft({ ...draft, label })}
            />
          </div>
        )}
      </Dialog>
      <Toaster />
    </AppShell>
  )
}

/** A labelled row next to the issue. On a phone only the value is left, as a chip. */
function Detail({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("flex h-9 items-center justify-between max-lg:rounded-lg max-lg:ring-1 max-lg:ring-border", className)}>
      <span className="text-muted-foreground max-lg:sr-only">{label}</span>
      {children}
    </div>
  )
}

function StatusMenu({ value, onChange, full }: { value: Status; onChange: (value: Status) => void; full?: boolean }) {
  return (
    <RowMenu
      label={`Status: ${value}`}
      items={statuses.map(({ name, icon: Icon, className }) => ({
        label: name,
        icon: <Icon className={className} />,
        checked: name === value,
        onSelect: () => onChange(name),
      }))}
      full={full}
      text={value}
    />
  )
}

function PriorityMenu({ value, onChange, full }: { value: Priority; onChange: (value: Priority) => void; full?: boolean }) {
  return (
    <RowMenu
      label={`Priority: ${value}`}
      items={priorities.map((name) => ({ label: name, icon: <Bars level={bars[name]} />, checked: name === value, onSelect: () => onChange(name) }))}
      full={full}
      text={value}
    />
  )
}

function RowMenu({
  label,
  items,
  full,
  text,
}: {
  label: string
  items: { label: string; icon: React.ReactNode; checked: boolean; onSelect: () => void }[]
  full?: boolean
  text: string
}) {
  const icon = items.find((item) => item.checked)?.icon
  return (
    <DropdownMenu
      label={label}
      items={items}
      trigger={
        <>
          {icon}
          {full && text}
        </>
      }
      triggerProps={{ variant: "ghost", size: full ? "md" : "icon-sm", "aria-label": label }}
      placement={full ? "bottom-end" : "bottom-start"}
    />
  )
}

function Bars({ level, label }: { level: number; label?: string }) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={!label || undefined}
      className={cn("flex size-3.5 shrink-0 items-end justify-center gap-px", level === 4 && "text-red-600 dark:text-red-400")}
    >
      {[1, 2, 3].map((bar) => (
        <span key={bar} className={cn("w-[3px] rounded-[1px] bg-current", bar > level && "opacity-25")} style={{ height: 3 + bar * 3 }} />
      ))}
    </span>
  )
}

function AddLine({ label, onAdd }: { label: string; onAdd: (text: string) => void }) {
  const [text, setText] = React.useState("")
  return (
    <form
      className="mt-1 flex h-8 items-center gap-2 text-[13px] text-muted-foreground"
      onSubmit={(event) => {
        event.preventDefault()
        if (text.trim()) onAdd(text.trim())
        setText("")
      }}
    >
      <Plus aria-hidden className="size-4" />
      <input
        aria-label={label}
        placeholder={label}
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
      />
    </form>
  )
}
