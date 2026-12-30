"use client"

import * as React from "react"
import {
  Braces,
  CircleCheck,
  CircleDashed,
  ClipboardList,
  Clock,
  FileText,
  Globe,
  History,
  Hourglass,
  LayoutTemplate,
  type LucideIcon,
  Mail,
  MessageSquare,
  Play,
  Plug,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Split,
  Table2,
  Tags,
  Trash2,
  UserCheck,
  Webhook,
  Workflow,
  X,
} from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { Badge, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { EmptyState } from "@/components/swank/empty-state"
import { FlowCanvas, type FlowEdge, type FlowNode } from "@/components/swank/flow-canvas"
import { FlowList } from "@/components/swank/flow-list"
import { IconButton } from "@/components/swank/icon-button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { SideSheet } from "@/components/swank/side-sheet"
import { Spinner } from "@/components/swank/spinner"
import { Switch } from "@/components/swank/switch"
import { TextArea } from "@/components/swank/text-area"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type StepKind = "trigger" | "agent" | "logic" | "action"
type Step = FlowNode & { kind: StepKind; type: string; title: string; detail: string; note?: string; retry: boolean; on: boolean }
type RunState = "waiting" | "running" | "done" | "skipped"

const sections: NavSection[] = [
  {
    items: [
      { label: "Workflows", icon: Workflow },
      { label: "Runs", icon: History, badge: 3 },
      { label: "Templates", icon: LayoutTemplate },
      { label: "Connections", icon: Plug },
      { label: "Variables", icon: Braces },
    ],
  },
  { label: "Recent", items: [{ label: "New wholesale order" }, { label: "Low stock alert" }, { label: "Weekly report" }] },
]
const palette: { group: string; kind: StepKind; items: { type: string; icon: LucideIcon; detail: string }[] }[] = [
  {
    group: "Start",
    kind: "trigger",
    items: [
      { type: "New order", icon: ShoppingBag, detail: "When an order comes in" },
      { type: "Schedule", icon: Clock, detail: "Every day at 9:00" },
      { type: "Webhook", icon: Webhook, detail: "When a URL is called" },
      { type: "Form sent", icon: ClipboardList, detail: "When someone fills a form" },
    ],
  },
  {
    group: "Think",
    kind: "agent",
    items: [
      { type: "Ask an agent", icon: Sparkles, detail: "Answer with a written result" },
      { type: "Sort text", icon: Tags, detail: "Pick one of your labels" },
      { type: "Read a file", icon: FileText, detail: "Pull out names and numbers" },
    ],
  },
  {
    group: "Decide",
    kind: "logic",
    items: [
      { type: "Condition", icon: Split, detail: "Go one of two ways" },
      { type: "Wait", icon: Hourglass, detail: "Pause for 1 hour" },
      { type: "Approval", icon: UserCheck, detail: "Ask a person first" },
    ],
  },
  {
    group: "Act",
    kind: "action",
    items: [
      { type: "Send email", icon: Mail, detail: "To the customer" },
      { type: "Post message", icon: MessageSquare, detail: "To a team channel" },
      { type: "Add a row", icon: Table2, detail: "In a table you pick" },
      { type: "Call an API", icon: Globe, detail: "GET or POST" },
    ],
  },
]
const icons = Object.fromEntries(palette.flatMap((group) => group.items.map((item) => [item.type, item.icon])))
const kinds = {
  trigger: { label: "Start", tone: "blue" },
  agent: { label: "Think", tone: "violet" },
  logic: { label: "Decide", tone: "amber" },
  action: { label: "Act", tone: "green" },
} as const
const step = (id: string, kind: StepKind, type: string, title: string, detail: string, x: number, y: number, note?: string): Step => ({
  id,
  kind,
  type,
  title,
  detail,
  note,
  x,
  y,
  width: 216,
  height: 78,
  retry: kind !== "trigger",
  on: true,
})
const firstSteps = [
  step("a", "trigger", "New order", "Wholesale order", "From the online store", 232, 24),
  step(
    "b",
    "agent",
    "Read a file",
    "Read the order form",
    "Items and delivery date",
    232,
    148,
    "Pull out the company name, each item with its amount, and the delivery date they ask for."
  ),
  step("c", "logic", "Condition", "Is it over $2,000?", "order.total > 2000", 232, 272),
  step("d", "logic", "Approval", "Ask the sales lead", "Mina Okoye, in 4 hours", 56, 396),
  step("e", "action", "Add a row", "Add to the order book", "Orders, January", 408, 396),
  step("f", "action", "Send email", "Confirm the order", "Uses the order template", 232, 520),
]
const firstEdges: FlowEdge[] = [
  { from: "a", to: "b", axis: "y" },
  { from: "b", to: "c", axis: "y" },
  { from: "c", to: "d", label: "Yes", axis: "y" },
  { from: "c", to: "e", label: "No", axis: "y" },
  { from: "d", to: "f", axis: "y" },
  { from: "e", to: "f", axis: "y" },
]

/** Steps grouped by how far they are from the start, so side branches run together. */
function order(steps: Step[], edges: FlowEdge[]) {
  const depth = new Map(steps.map((entry) => [entry.id, 0]))
  for (let round = 0; round < steps.length; round++)
    for (const edge of edges) depth.set(edge.to, Math.min(steps.length, Math.max(depth.get(edge.to) ?? 0, (depth.get(edge.from) ?? 0) + 1)))
  return [...new Set(depth.values())].sort((a, b) => a - b).map((level) => steps.filter((entry) => depth.get(entry.id) === level))
}

export function WorkflowBuilder() {
  const [active, setActive] = React.useState("New wholesale order")
  const [steps, setSteps] = React.useState(firstSteps)
  const [edges, setEdges] = React.useState(firstEdges)
  const [selected, setSelected] = React.useState<string | undefined>("b")
  const [query, setQuery] = React.useState("")
  const [live, setLive] = React.useState(false)
  const [level, setLevel] = React.useState<number>()
  const [log, setLog] = React.useState(false)
  // Phones get the steps as a list. The map is one press away.
  const [phoneView, setPhoneView] = React.useState("List")
  const [adding, setAdding] = React.useState<{ from?: string; to?: string }>()
  const levels = order(steps, edges)
  const current = steps.find((entry) => entry.id === selected)
  const running = level !== undefined && level < levels.length
  const Icon = current && icons[current.type]

  // On small screens the settings cover the canvas, so they start closed.
  React.useEffect(() => {
    if (window.matchMedia("(max-width: 64rem)").matches) setSelected(undefined)
  }, [])

  React.useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => setLevel((old) => (old ?? 0) + 1), 900)
    return () => clearTimeout(timer)
  }, [level, running])

  const stateOf = (id: string): RunState | undefined => {
    if (level === undefined) return undefined
    const entry = steps.find((item) => item.id === id)!
    const at = levels.findIndex((list) => list.some((item) => item.id === id))
    // The order in the test run is over $2,000, so it never takes the other way.
    const ways = edges.filter((edge) => edge.to === id)
    if (!entry.on || (ways.length > 0 && at <= level && ways.every((edge) => edge.label === "No"))) return "skipped"
    return at < level ? "done" : at === level ? "running" : "waiting"
  }
  const patch = (id: string, change: Partial<Step>) => setSteps((old) => old.map((entry) => (entry.id === id ? { ...entry, ...change } : entry)))
  const between = (kind: StepKind, item: { type: string; detail: string }, from: Step, to: Step) => {
    const id = crypto.randomUUID()
    // Everything from the next step down makes room.
    setSteps([
      ...steps.map((entry) => (entry.y >= to.y ? { ...entry, y: entry.y + 124 } : entry)),
      step(id, kind, item.type, item.type, item.detail, to.x, to.y),
    ])
    setEdges(
      edges.flatMap((edge) => (edge.from === from.id && edge.to === to.id ? [{ ...edge, to: id }, { from: id, to: to.id, axis: "y" as const }] : [edge]))
    )
    setSelected(id)
    setLevel(undefined)
  }
  const add = (kind: StepKind, item: { type: string; detail: string }) => {
    const [from, to] = [steps.find((entry) => entry.id === adding?.from), steps.find((entry) => entry.id === adding?.to)]
    setAdding(undefined)
    setQuery("")
    if (from && to && kind !== "trigger") return between(kind, item, from, to)
    const id = crypto.randomUUID()
    const after = kind === "trigger" ? undefined : (from ?? current ?? steps.at(-1))
    const y = after ? after.y + 124 : 24
    const taken = (x: number) => steps.some((entry) => Math.abs(entry.y - y) < 90 && Math.abs(entry.x - x) < 216)
    const start = after?.x ?? 40
    const x = [start, start + 230, start - 230, start + 460].find((value) => value >= 0 && value <= 460 && !taken(value)) ?? start + 24
    setSteps([...steps, step(id, kind, item.type, item.type, item.detail, x, y)])
    if (after) setEdges([...edges, { from: after.id, to: id, axis: "y" }])
    setSelected(id)
    setLevel(undefined)
  }
  const remove = (id: string) => {
    // Joins the steps on both sides, so the workflow stays in one piece.
    const [before, after] = [edges.filter((edge) => edge.to === id), edges.filter((edge) => edge.from === id)]
    const rest = edges.filter((edge) => edge.from !== id && edge.to !== id)
    const joined = before.flatMap((a) => after.map((b) => ({ from: a.from, to: b.to, label: a.label, axis: "y" as const })))
    setEdges([...rest, ...joined.filter((a) => !rest.some((b) => a.from === b.from && a.to === b.to))])
    setSteps(steps.filter((entry) => entry.id !== id))
    setSelected(undefined)
    setLevel(undefined)
  }
  const run = () => {
    setLog(true)
    setLevel(0)
  }
  const pick = (
    <div className="space-y-4">
      {palette.map((group) => {
        const items = group.items.filter((item) => item.type.toLowerCase().includes(query.trim().toLowerCase()))
        return (
          items.length > 0 && (
            <section key={group.group}>
              <h3 className="px-2 pb-1 text-xs text-muted-foreground">{group.group}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item.type}>
                    <button
                      type="button"
                      title={item.detail}
                      onClick={() => add(group.kind, item)}
                      className="group flex h-8 w-full items-center gap-2 rounded-lg px-2 text-left text-[13px] outline-none max-md:h-11 max-md:gap-3 hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span aria-hidden className={cn("flex size-5 items-center justify-center rounded-md max-md:size-7", tones[kinds[group.kind].tone].soft)}>
                        <item.icon className="size-3" />
                      </span>
                      <span className="min-w-0">
                        {item.type}
                        <span className="block truncate text-xs text-muted-foreground md:hidden">{item.detail}</span>
                      </span>
                      <Plus
                        aria-hidden
                        className="ml-auto size-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )
        )
      })}
    </div>
  )

  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Tidewater Goods", mark: <Workflow />, tint: "bg-brand-600" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Mina Okoye", detail: "Operations" }}
        />
      }
      title={<Breadcrumb items={active === "New wholesale order" ? ["Workflows", active] : [active]} />}
      actions={
        <>
          <Badge appearance="outline" tone={live ? "green" : "gray"} dot={live ? "live" : true} className="max-md:hidden">
            {live ? "Live" : "Draft"}
          </Badge>
          <SwankButton size="sm" onClick={run} loading={running}>
            <Play />
            {running ? "Running" : "Test run"}
          </SwankButton>
          <SwankButton
            size="sm"
            variant="primary"
            onClick={() => {
              setLive(!live)
              toast(live ? "Workflow paused" : "Workflow is live", {
                description: live ? "New orders wait until you turn it on." : "It runs on the next wholesale order.",
                tone: "success",
              })
            }}
          >
            {live ? "Pause" : "Publish"}
          </SwankButton>
          <ThemeToggle className="max-sm:hidden" />
        </>
      }
    >
      {active !== "New wholesale order" ? (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<Workflow />}
            title={`${active} goes here`}
            description="This screen shows the workflow. Put your own page behind this link."
            action={
              <SwankButton size="sm" onClick={() => setActive("New wholesale order")}>
                Back to the workflow
              </SwankButton>
            }
          />
        </div>
      ) : (
        <>
          <div className="flex h-full">
            <aside aria-label="Steps to add" className="hidden w-52 shrink-0 flex-col border-r border-border/70 md:flex">
              <div className="p-2">
                <label className="flex h-8 items-center gap-2 rounded-lg bg-muted/60 px-2.5 focus-within:ring-2 focus-within:ring-ring">
                  <Search aria-hidden className="size-3.5 text-muted-foreground" />
                  <input
                    aria-label="Find a step"
                    placeholder="Find a step"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-[13px] outline-none"
                  />
                </label>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto px-1.5 pb-4">{pick}</div>
            </aside>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="relative min-h-0 flex-1">
                <div className={cn("h-full overflow-y-auto overscroll-contain bg-muted/30 px-4 pt-14 pb-10 md:hidden", phoneView !== "List" && "hidden")}>
                  <FlowList
                    label="Steps"
                    steps={steps}
                    links={edges.map((edge) => ({
                      ...edge,
                      done: stateOf(edge.from) === "done" && ["done", "running"].includes(stateOf(edge.to) ?? ""),
                      dashed: !steps.find((entry) => entry.id === edge.to)?.on,
                    }))}
                    nameOf={(entry) => entry.title}
                    onAdd={(from, to) => setAdding({ from, to })}
                    renderStep={(entry) => (
                      <StepBox node={entry} state={stateOf(entry.id)} active={entry.id === selected} onSelect={() => setSelected(entry.id)} />
                    )}
                  />
                </div>
                <SegmentedControl
                  label="Show the steps as"
                  options={["List", "Map"]}
                  value={phoneView}
                  onValueChange={setPhoneView}
                  className="absolute top-3 left-3 z-10 bg-muted md:hidden dark:bg-muted"
                />
                <SwankButton size="sm" className="absolute top-3 right-3 z-10 md:hidden" onClick={() => setAdding({})}>
                  <Plus />
                  Add step
                </SwankButton>
                <FlowCanvas
                  interactive
                  className={cn("h-full", phoneView === "List" && "max-md:hidden")}
                  label="Workflow"
                  width={680}
                  height={Math.max(620, ...steps.map((entry) => entry.y + 120))}
                  nodes={steps}
                  edges={edges.map((edge) => {
                    const [from, to] = [stateOf(edge.from), stateOf(edge.to)]
                    return {
                      ...edge,
                      live: from === "done" && to === "running",
                      tone: from === "done" && (to === "done" || to === "running") ? "blue" : undefined,
                      dashed: !steps.find((entry) => entry.id === edge.to)?.on,
                    }
                  })}
                  onMove={(id, x, y) => patch(id, { x, y })}
                  renderNode={(node) => (
                    <StepBox node={node} state={stateOf(node.id)} active={node.id === selected} onSelect={() => setSelected(node.id)} />
                  )}
                />
              </div>
              {log && (
                <section aria-label="Test run" className="max-h-52 shrink-0 overflow-y-auto border-t border-border/70 bg-background text-[13px]">
                  <header className="sticky top-0 flex h-10 items-center gap-2 bg-background px-4">
                    <h2 className="font-medium">Test run</h2>
                    <span className="text-muted-foreground" role="status">
                      {running
                        ? `Step ${Math.min((level ?? 0) + 1, levels.length)} of ${levels.length}`
                        : `Finished in ${(levels.length * 0.9).toFixed(1)}s`}
                    </span>
                    <IconButton
                      small
                      label="Close test run"
                      className="ml-auto"
                      onClick={() => {
                        setLog(false)
                        setLevel(undefined)
                      }}
                    >
                      <X />
                    </IconButton>
                  </header>
                  <ul className={cn("px-2 pb-2", phoneView === "List" && "max-md:hidden")}>
                    {levels.flat().map((entry) => {
                      const state = stateOf(entry.id)
                      return (
                        <li key={entry.id}>
                          <button
                            type="button"
                            onClick={() => setSelected(entry.id)}
                            className="flex h-8 w-full items-center gap-2.5 rounded-lg px-2 text-left outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <StateMark state={state} />
                            <span className={cn("font-medium", state === "waiting" && "text-muted-foreground")}>{entry.title}</span>
                            <span className="truncate text-muted-foreground max-sm:hidden">
                              {state === "done"
                                ? (results[entry.type] ?? "Finished")
                                : state === "skipped"
                                  ? entry.on
                                    ? "Not needed for this order"
                                    : "Turned off"
                                  : state === "running"
                                    ? "Working on it"
                                    : ""}
                            </span>
                            {state === "done" && (
                              <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                                {(0.2 + (entry.title.length % 7) / 10).toFixed(1)}s
                              </span>
                            )}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </section>
              )}
            </div>
            {current && (
              <aside
                aria-label="Step settings"
                className="absolute inset-y-0 right-0 z-30 flex w-72 flex-col border-l max-sm:w-full max-sm:border-l-0 border-border/70 bg-background max-lg:shadow-xl lg:static"
              >
                <header className="flex items-center gap-2.5 border-b border-border/70 p-4">
                  <span
                    aria-hidden
                    className={cn("flex size-8 items-center justify-center rounded-lg [&_svg]:size-4", tones[kinds[current.kind].tone].soft)}
                  >
                    {Icon && <Icon />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate text-[13px] font-medium">{current.type}</h2>
                    <p className="text-xs text-muted-foreground">{kinds[current.kind].label}</p>
                  </div>
                  <IconButton small label="Close settings" onClick={() => setSelected(undefined)}>
                    <X />
                  </IconButton>
                </header>
                <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4">
                  <TextField label="Name" value={current.title} onValueChange={(title) => patch(current.id, { title })} />
                  <TextField
                    label={current.type === "Condition" ? "Rule" : "Details"}
                    value={current.detail}
                    onValueChange={(detail) => patch(current.id, { detail })}
                    className={cn(current.type === "Condition" && "[&_input]:font-mono [&_input]:text-xs")}
                  />
                  {current.kind === "agent" && (
                    <TextArea
                      label="Instructions"
                      rows={5}
                      value={current.note ?? ""}
                      onValueChange={(note) => patch(current.id, { note })}
                      hint="Plain words work best."
                    />
                  )}
                  <div className="space-y-4 border-t border-border/70 pt-4">
                    <Switch
                      row
                      label="Turned on"
                      description="Runs skip this step when it is off."
                      checked={current.on}
                      onCheckedChange={(on) => patch(current.id, { on })}
                    />
                    {current.kind !== "trigger" && (
                      <Switch
                        row
                        label="Try again on errors"
                        description="Up to 3 times, a minute apart."
                        checked={current.retry}
                        onCheckedChange={(retry) => patch(current.id, { retry })}
                      />
                    )}
                  </div>
                  <div className="border-t border-border/70 pt-4">
                    <h3 className="mb-2 text-[13px] font-medium">Gets</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {edges.some((edge) => edge.to === current.id) ? (
                        edges
                          .filter((edge) => edge.to === current.id)
                          .map((edge) => <Badge key={edge.from}>{steps.find((entry) => entry.id === edge.from)?.title}</Badge>)
                      ) : (
                        <span className="text-[13px] text-muted-foreground">Nothing. This step starts the workflow.</span>
                      )}
                    </div>
                  </div>
                </div>
                <footer className="border-t border-border/70 p-3">
                  <SwankButton variant="danger" className="w-full" onClick={() => remove(current.id)}>
                    <Trash2 />
                    Delete step
                  </SwankButton>
                </footer>
              </aside>
            )}
          </div>
        </>
      )}
      <SideSheet open={!!adding} onOpenChange={(open) => !open && setAdding(undefined)} side="bottom" title="Add a step">
        {pick}
      </SideSheet>
      <Toaster />
    </AppShell>
  )
}

const results: Record<string, string> = {
  "New order": "Order 4821 from Northfield Cafe",
  "Read a file": "14 items, delivery January 12",
  Condition: "$2,340 is over $2,000",
  Approval: "Approved by Mina Okoye",
  "Add a row": "Row 218 added",
  "Send email": "Sent to orders@northfield.example",
}

function StateMark({ state }: { state?: RunState }) {
  if (state === "running") return <Spinner label="Running" className="size-3.5 text-brand-600 dark:text-brand-400" />
  if (state === "done") return <CircleCheck aria-label="Done" className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
  return <CircleDashed aria-label={state === "skipped" ? "Skipped" : "Waiting"} className="size-3.5 shrink-0 text-muted-foreground" />
}

function StepBox({ node, state, active, onSelect }: { node: Step; state?: RunState; active: boolean; onSelect: () => void }) {
  const Icon = icons[node.type]
  const kind = kinds[node.kind]
  return (
    <button
      type="button"
      aria-pressed={active}
      onPointerDown={(event) => event.pointerType === "mouse" && onSelect()}
      onClick={onSelect}
      className={cn(
        "block w-full cursor-[inherit] rounded-xl bg-card text-left shadow-sm ring-1 ring-border outline-none transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring",
        active && "ring-2 ring-brand-500 focus-visible:ring-brand-500",
        !node.on && "opacity-55"
      )}
    >
      <span className="flex items-center gap-2 px-3 pt-2.5">
        <span aria-hidden className={cn("flex size-6 shrink-0 items-center justify-center rounded-md [&_svg]:size-3.5", tones[kind.tone].soft)}>
          {Icon && <Icon />}
        </span>
        <span className="min-w-0 flex-1 truncate font-medium">{node.title}</span>
        {state && <StateMark state={state} />}
      </span>
      <span className="mt-1.5 flex items-center gap-2 border-t border-border/70 px-3 py-2 text-xs text-muted-foreground">
        <span className={tones[kind.tone].text}>{kind.label}</span>
        <span className="truncate">{node.detail}</span>
      </span>
    </button>
  )
}
