"use client"

import * as React from "react"
import {
  ArrowRight,
  ChartNoAxesColumn,
  ChevronDown,
  ClipboardList,
  Clock,
  Copy,
  Ellipsis,
  FlaskConical,
  History,
  Hourglass,
  MessageSquare,
  Minus,
  PanelLeft,
  Play,
  Plus,
  Printer,
  Redo2,
  RotateCcw,
  Send,
  Sparkles,
  Split,
  Table2,
  Tags,
  TextSearch,
  Trash2,
  Umbrella,
  Undo2,
  Waypoints,
  X,
} from "lucide-react"

import { AvatarStack, SwankAvatar } from "@/components/swank/avatar"
import { Badge, type Tone, tones } from "@/components/swank/badge"
import { BarChart } from "@/components/swank/bar-chart"
import { SwankButton } from "@/components/swank/button"
import { CanvasMinimap } from "@/components/swank/canvas-minimap"
import { CanvasObject } from "@/components/swank/canvas-object"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { EmptyState } from "@/components/swank/empty-state"
import { FlowList } from "@/components/swank/flow-list"
import { IconButton } from "@/components/swank/icon-button"
import { IconRail } from "@/components/swank/icon-rail"
import { type CanvasView, InfiniteCanvas, zoomAt } from "@/components/swank/infinite-canvas"
import { MenuSelect } from "@/components/swank/menu-select"
import { NodeCard, type NodeStatus } from "@/components/swank/node-card"
import { type LinkedNode, type NodeLink, NodeLinks } from "@/components/swank/node-links"
import { type OutputField, OutputFields } from "@/components/swank/output-fields"
import { PromptEditor } from "@/components/swank/prompt-editor"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { SideSheet } from "@/components/swank/side-sheet"
import { Slider } from "@/components/swank/slider"
import { SplitButton } from "@/components/swank/split-button"
import { StatCard, StatGroup } from "@/components/swank/stat-card"
import { stepDataType, StepPalette } from "@/components/swank/step-palette"
import { StickyNote } from "@/components/swank/sticky-note"
import { Switch } from "@/components/swank/switch"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { TimeLanes } from "@/components/swank/time-lanes"
import { toast, Toaster } from "@/components/swank/toaster"
import { UnderlineTabs } from "@/components/swank/underline-tabs"
import { cn } from "@/lib/utils"

type StepKind = "form" | "clock" | "find" | "add" | "split" | "wait" | "write" | "sort" | "mail" | "label" | "chat"
type Step = {
  id: string
  kind: StepKind
  title: string
  detail: string
  rows: { label: string; value: string }[]
  ms: number
  x: number
  y: number
  on: boolean
  model: string
  freedom: number
  words: number
  prompt: string
  fields: OutputField[]
}
type Join = NodeLink & { axis: "x" | "y"; /** Only taken when the answer is no. */ aside?: boolean }
type Doc = { steps: Step[]; links: Join[] }
type Run = { id: number; who: string; pace: number; failed?: string }
type FlowInfo = { id: string; name: string; today: number; live: boolean }

const kinds: Record<StepKind, { label: string; icon: React.ReactNode; hint: string; tone: Tone }> = {
  form: { label: "Form", icon: <ClipboardList />, hint: "When someone sends a form", tone: "blue" },
  clock: { label: "Clock", icon: <Clock />, hint: "Every day at a set time", tone: "blue" },
  find: { label: "Find a row", icon: <TextSearch />, hint: "Look something up in a table", tone: "gray" },
  add: { label: "Add a row", icon: <Table2 />, hint: "Write to a table", tone: "gray" },
  split: { label: "Split", icon: <Split />, hint: "Go one of two ways", tone: "amber" },
  wait: { label: "Wait", icon: <Hourglass />, hint: "Pause for a while", tone: "amber" },
  write: { label: "Write", icon: <Sparkles />, hint: "Ask a model for text", tone: "violet" },
  sort: { label: "Sort", icon: <Tags />, hint: "Ask a model to pick a label", tone: "violet" },
  mail: { label: "Send mail", icon: <Send />, hint: "To anyone with an address", tone: "green" },
  label: { label: "Print label", icon: <Printer />, hint: "On the shelf printer", tone: "green" },
  chat: { label: "Team chat", icon: <MessageSquare />, hint: "In the staff chat", tone: "green" },
}
const palette = (
  [
    ["Begin with", ["form", "clock"]],
    ["Tables", ["find", "add"]],
    ["Decide", ["split", "wait"]],
    ["Think", ["write", "sort"]],
    ["Act", ["mail", "label", "chat"]],
  ] as [string, StepKind[]][]
).map(([label, list]) => ({ label, steps: list.map((id) => ({ id, label: kinds[id].label, icon: kinds[id].icon, hint: kinds[id].hint })) }))
const thinks = (kind: StepKind) => kind === "write" || kind === "sort"
const step = (
  id: string,
  kind: StepKind,
  title: string,
  detail: string,
  ms: number,
  x: number,
  y: number,
  rows: [string, string][] = [],
  more: Partial<Step> = {}
): Step => ({
  id,
  kind,
  title,
  detail,
  ms,
  x,
  y,
  rows: rows.map(([label, value]) => ({ label, value })),
  on: true,
  model: "Balanced",
  freedom: 0.3,
  words: 120,
  prompt: "",
  fields: [],
  ...more,
})
const wide = 224
const heightOf = (entry: Step) => 56 + (entry.rows.length ? entry.rows.length * 22 + 22 : 0) + 33
const field = (id: string, name: string, kind: OutputField["kind"], required = true): OutputField => ({ id, name, kind, required })

const flowList: FlowInfo[] = [
  { id: "match", name: "Match lost items", today: 63, live: true },
  { id: "umbrella", name: "Umbrella season", today: 41, live: true },
  { id: "ninety", name: "Unclaimed after 90 days", today: 7, live: true },
  { id: "tram", name: "Tram company handover", today: 0, live: false },
]
const docs: Record<string, Doc> = {
  match: {
    steps: [
      step("a", "form", "Lost item report", "Form on the website", 6, 0, 0, [
        ["Form", "Lost item"],
        ["Asks for", "What, where, when"],
      ]),
      step("b", "find", "Search the shelves", "Table, Found items", 58, 0, 188, [
        ["Compare", "@report.item"],
        ["Within", "3 days of the date"],
      ]),
      step("c", "split", "Is anything close?", "Score of 80 or more", 3, 304, 188, [
        ["Yes", "Hold it at the desk"],
        ["No", "Try next week"],
      ]),
      step("d", "wait", "Try next week", "Pause for 7 days", 0, 304, 376, [["Then", "Search the shelves"]]),
      step("e", "label", "Hold it at the desk", "Shelf printer, front office", 640, 608, 0, [
        ["Label", "@match.shelf"],
        ["Keep for", "14 days"],
      ]),
      step(
        "f",
        "write",
        "Write the good news",
        "Balanced model",
        1290,
        608,
        188,
        [
          ["Prompt", "Tell the owner we may have it"],
          ["Returns", "title, message"],
        ],
        {
          prompt:
            "Tell @report.name that we may have found their @report.item. It was handed in at @match.place. Do not describe it in detail, and ask for one thing only the owner would know.",
          fields: [field("1", "title", "text"), field("2", "message", "text"), field("3", "question", "text", false)],
        }
      ),
      step("g", "mail", "Send it", "From desk@example.com", 180, 608, 376, [
        ["To", "@report.email"],
        ["Subject", "@letter.title"],
      ]),
    ],
    links: [
      { id: "ab", from: "a", to: "b", axis: "y" },
      { id: "bc", from: "b", to: "c", axis: "x" },
      { id: "ce", from: "c", to: "e", axis: "x", label: "Yes" },
      { id: "cd", from: "c", to: "d", axis: "y", label: "No", aside: true },
      { id: "ef", from: "e", to: "f", axis: "y" },
      { id: "fg", from: "f", to: "g", axis: "y" },
    ],
  },
  umbrella: {
    steps: [
      step("a", "form", "Umbrella handed in", "Tablet at the counter", 5, 140, 0, [["Asks for", "Color, handle, tram line"]]),
      step("b", "sort", "Name the kind", "Balanced model", 410, 140, 190, [["Labels", "Folding, long, child"]], {
        prompt: "Pick the kind of umbrella from @report.item. If it is broken, say broken.",
        fields: [field("1", "kind", "text")],
      }),
      step("c", "label", "Print a rack label", "Shelf printer, basement", 590, 420, 190, [["Label", "@match.shelf"]]),
    ],
    links: [
      { id: "ab", from: "a", to: "b", axis: "y" },
      { id: "bc", from: "b", to: "c", axis: "x" },
    ],
  },
  ninety: {
    steps: [
      step("a", "clock", "Every Monday", "At 7:30", 2, 0, 80, [["Next", "January 4"]]),
      step("b", "find", "Find old items", "Table, Found items", 72, 290, 80, [["Older than", "90 days"]]),
      step("c", "chat", "Ask for a last look", "Staff chat, Basement", 150, 580, 80, [["Message", "Please check shelf 9"]]),
    ],
    links: [
      { id: "ab", from: "a", to: "b", axis: "x" },
      { id: "bc", from: "b", to: "c", axis: "x" },
    ],
  },
  tram: { steps: [step("a", "clock", "Every evening", "At 22:15", 2, 240, 120, [["Next", "Tonight"]])], links: [] },
}
const templates = [
  { name: "Lost phone on silent", about: "Rings the number once a day, then writes to the owner.", from: "umbrella" },
  { name: "Monthly charity box", about: "Picks what can be given away and books the van.", from: "ninety" },
  { name: "Post it back", about: "Finds a match, asks for the postage and prints a label.", from: "match" },
]
const variables = [
  { name: "report.name", example: "Tilde Aaberg" },
  { name: "report.email", example: "tilde@example.com" },
  { name: "report.item", example: "a green accordion case" },
  { name: "report.day", example: "December 28" },
  { name: "match.place", example: "Tram 6, last stop" },
  { name: "match.shelf", example: "Row 4, box 11" },
  { name: "match.score", example: "91" },
  { name: "letter.title", example: "Good news about your case" },
]
const firstRuns: Run[] = [
  { id: 871, who: "Tilde Aaberg", pace: 1 },
  { id: 870, who: "Ruben Castel", pace: 0.82 },
  { id: 869, who: "Aoife Brennan", pace: 1.2 },
  { id: 868, who: "Jun Takeda", pace: 0.9, failed: "e" },
  { id: 867, who: "Marta Silva", pace: 1.06 },
  { id: 866, who: "Kofi Annor", pace: 0.94 },
]
const fill = (text: string) => text.replace(/@([\w.]*\w)/g, (all, name) => variables.find((entry) => entry.name === name)?.example ?? all)
const time = (ms: number) => (ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${Math.round(ms)} ms`)

/** The steps a run goes through, in order. */
function pathOf({ steps, links }: Doc) {
  const path: Step[] = []
  let next = steps.find((entry) => !links.some((link) => link.to === entry.id))
  while (next && !path.includes(next)) {
    path.push(next)
    const from = next.id
    const link = links.find((entry) => entry.from === from && !entry.aside)
    next = steps.find((entry) => entry.id === link?.to)
  }
  return path.filter((entry) => entry.on)
}

export function AutomationStudio() {
  const [flows, setFlows] = React.useState(flowList)
  const [flow, setFlow] = React.useState("match")
  const [saved, setSaved] = React.useState(docs)
  const [area, setArea] = React.useState("Flows")
  const [tab, setTab] = React.useState("Build")
  const [side, setSide] = React.useState("Flows")
  const [selected, setSelected] = React.useState<string | undefined>("f")
  const [pane, setPane] = React.useState("Settings")
  const [bottom, setBottom] = React.useState("Timeline")
  const [showBottom, setShowBottom] = React.useState(true)
  const [showLeft, setShowLeft] = React.useState(false)
  const [runs, setRuns] = React.useState(firstRuns)
  const [runId, setRunId] = React.useState(871)
  const [at, setAt] = React.useState<number>()
  const [testing, setTesting] = React.useState(false)
  const [tested, setTested] = React.useState<string>()
  const [changes, setChanges] = React.useState(1)
  const [past, setPast] = React.useState<Doc[]>([])
  const [future, setFuture] = React.useState<Doc[]>([])
  const [view, setView] = React.useState<CanvasView>({ x: 24, y: 60, zoom: 0.9 })
  const [screen, setScreen] = React.useState({ width: 800, height: 560 })
  // Phones get the steps as a list. The map is one press away.
  const [phoneView, setPhoneView] = React.useState("List")
  const [adding, setAdding] = React.useState<{ from?: string; to?: string }>()
  const stage = React.useRef<HTMLDivElement>(null)
  const dragging = React.useRef(false)

  const doc = saved[flow]
  const info = flows.find((entry) => entry.id === flow)!
  const current = doc.steps.find((entry) => entry.id === selected)
  const path = pathOf(doc)
  const running = at !== undefined
  const run = runs.find((entry) => entry.id === runId)!
  const failedAt = path.findIndex((entry) => entry.id === run.failed)
  const reached = running ? at : failedAt >= 0 ? failedAt : path.length
  const spans = path.map((entry, i) => {
    const start = path.slice(0, i).reduce((sum, item) => sum + item.ms * run.pace, 0)
    return { step: entry, start, end: start + entry.ms * run.pace }
  })
  const total = spans.at(running ? -1 : failedAt >= 0 ? failedAt : -1)?.end ?? 0
  const scale = Math.max(100, spans.at(-1)?.end ?? 0) * 1.12

  // Side panels cover the canvas on small screens, so they start closed.
  React.useEffect(() => {
    if (window.matchMedia("(max-width: 80rem)").matches) setSelected(undefined)
    if (window.matchMedia("(max-width: 48rem)").matches) setShowBottom(false)
  }, [])
  const fit = (steps = doc.steps) => {
    const box = { width: stage.current?.clientWidth ?? 800, height: stage.current?.clientHeight ?? 560 }
    const right = Math.max(...steps.map((entry) => entry.x + wide))
    const low = Math.max(...steps.map((entry) => entry.y + heightOf(entry)))
    const zoom = Math.min(1, Math.max(box.width < 500 ? 0.8 : 0.5, Math.min((box.width - 48) / right, (box.height - 110) / low)))
    setView({ x: Math.max(20, (box.width - right * zoom) / 2), y: 58, zoom })
  }
  React.useEffect(() => {
    fit()
    const observer = new ResizeObserver(() => stage.current && setScreen({ width: stage.current.clientWidth, height: stage.current.clientHeight }))
    observer.observe(stage.current!)
    return () => observer.disconnect()
    // Only when the page opens, when another flow is picked and when a phone switches to the map.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flow, phoneView])

  React.useEffect(() => {
    if (at === undefined) return
    const timer = setTimeout(() => {
      if (at < path.length) return setAt(at + 1)
      setAt(undefined)
      toast("Test run finished", { description: `${path.length} steps, nothing failed.`, tone: "success" })
    }, 550)
    return () => clearTimeout(timer)
  }, [at, path.length])
  React.useEffect(() => {
    if (!testing) return
    const timer = setTimeout(() => {
      setTesting(false)
      setTested(selected)
      setPane("Test")
    }, 900)
    return () => clearTimeout(timer)
  }, [testing, selected])

  const setDoc = (next: Doc) => setSaved((old) => ({ ...old, [flow]: next }))
  const commit = (next: Doc) => {
    setPast((old) => [...old.slice(-30), doc])
    setFuture([])
    setChanges((old) => old + 1)
    setDoc(next)
  }
  const undo = () => {
    const last = past.at(-1)
    if (!last) return
    setFuture([doc, ...future])
    setPast(past.slice(0, -1))
    setDoc(last)
  }
  const redo = () => {
    if (!future[0]) return
    setPast([...past, doc])
    setFuture(future.slice(1))
    setDoc(future[0])
  }
  const patch = (id: string, change: Partial<Step>) =>
    commit({ ...doc, steps: doc.steps.map((entry) => (entry.id === id ? { ...entry, ...change } : entry)) })
  /** Puts a step on the line between two others, and moves what follows out of the way. */
  const between = (kind: StepKind, link: Join) => {
    const id = crypto.randomUUID()
    const to = doc.steps.find((entry) => entry.id === link.to)!
    const from = doc.steps.find((entry) => entry.id === link.from)!
    const across = link.axis === "x"
    const rows: [string, string][] = thinks(kind) ? [["Prompt", "Not written yet"]] : [["Setup", "Not done yet"]]
    const fresh = step(id, kind, kinds[kind].label, kinds[kind].hint, thinks(kind) ? 900 : 120, to.x, across ? from.y : to.y, rows)
    const moved = doc.steps.map((entry) =>
      across ? (entry.x >= to.x ? { ...entry, x: entry.x + 304 } : entry) : entry.y >= to.y ? { ...entry, y: entry.y + heightOf(fresh) + 45 } : entry
    )
    commit({
      steps: [...moved, fresh],
      links: doc.links.flatMap((entry) =>
        entry.id === link.id ? [{ ...entry, to: id }, { id: crypto.randomUUID(), from: id, to: to.id, axis: link.axis }] : [entry]
      ),
    })
    setSelected(id)
    setPane("Settings")
  }
  const add = (kind: StepKind, spot?: { x: number; y: number }) => {
    const id = crypto.randomUUID()
    const link = doc.links.find((entry) => entry.from === adding?.from && entry.to === adding?.to)
    const start = doc.steps.find((entry) => entry.id === adding?.from)
    setAdding(undefined)
    if (link) return between(kind, link)
    const after = spot ? undefined : (start ?? current ?? doc.steps.at(-1))
    const taken = (x: number, y: number) => doc.steps.some((entry) => Math.abs(entry.x - x) < wide && Math.abs(entry.y - y) < 150)
    const y = after ? after.y + heightOf(after) + 45 : 0
    const x = after ? ([after.x, after.x + 304, after.x - 304, after.x + 608].find((value) => !taken(value, y)) ?? after.x + 30) : 0
    const fresh = step(
      id,
      kind,
      kinds[kind].label,
      kinds[kind].hint,
      thinks(kind) ? 900 : 120,
      spot?.x ?? x,
      spot?.y ?? y,
      thinks(kind) ? [["Prompt", "Not written yet"]] : [["Setup", "Not done yet"]]
    )
    commit({
      steps: [...doc.steps, fresh],
      links: after
        ? [...doc.links, { id: crypto.randomUUID(), from: after.id, to: id, axis: "y", aside: doc.links.some((link) => link.from === after.id) }]
        : doc.links,
    })
    setSelected(id)
    setPane("Settings")
    setShowLeft(false)
  }
  const remove = (id: string) => {
    commit({ steps: doc.steps.filter((entry) => entry.id !== id), links: doc.links.filter((link) => link.from !== id && link.to !== id) })
    setSelected(undefined)
    toast("Step removed", { action: { label: "Undo", onClick: () => setDoc(doc) } })
  }
  const pick = (id: string) => {
    setFlow(id)
    setSelected(undefined)
    setPast([])
    setFuture([])
    setAt(undefined)
    setTab("Build")
    setShowLeft(false)
  }
  const start = () => {
    const id = Math.max(...runs.map((entry) => entry.id)) + 1
    setRuns([{ id, who: "Test with sample data", pace: 1 }, ...runs])
    setRunId(id)
    setTab("Build")
    setShowBottom(true)
    setBottom("Timeline")
    setAt(0)
  }
  const statusOf = (id: string): NodeStatus | undefined => {
    const i = path.findIndex((entry) => entry.id === id)
    if (i < 0) return undefined
    if (!running && i === failedAt) return "error"
    if (running && i === at) return "running"
    return i < reached ? "done" : running ? "waiting" : "idle"
  }

  const flowRows = (
    <ul>
      {flows.map((entry) => (
        <li key={entry.id}>
          <button
            type="button"
            aria-current={entry.id === flow || undefined}
            onClick={() => pick(entry.id)}
            className="flex h-8 w-full items-center gap-3 rounded-lg px-2.5 text-left text-[13px] outline-none hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring aria-[current]:bg-foreground/7 aria-[current]:font-medium"
          >
            <span className="min-w-0 flex-1 truncate">{entry.name}</span>
            <span className="text-xs font-normal text-muted-foreground tabular-nums">{entry.live ? entry.today : "draft"}</span>
          </button>
        </li>
      ))}
    </ul>
  )
  const left = (
    <>
      <UnderlineTabs
        label="Library"
        className="px-4"
        value={side}
        onValueChange={setSide}
        tabs={[
          { value: "Flows", label: "Flows" },
          { value: "Ideas", label: "Ideas" },
          { value: "Variables", label: "Variables" },
        ]}
      />
      <div className="min-h-0 flex-1 overflow-y-auto">
        {side === "Flows" && (
          <>
            <div className="border-b border-border/70 p-2">{flowRows}</div>
            <StepPalette className="p-4" groups={palette} onAdd={(entry) => add(entry.id as StepKind)} />
          </>
        )}
        {side === "Ideas" && (
          <ul className="space-y-2 p-3">
            {templates.map((entry) => (
              <li key={entry.name} className="rounded-xl bg-card p-3 text-[13px] shadow-xs ring-1 ring-border/80">
                <h3 className="font-medium">{entry.name}</h3>
                <p className="mt-0.5 leading-5 text-muted-foreground">{entry.about}</p>
                <SwankButton
                  size="sm"
                  className="mt-2.5"
                  onClick={() => {
                    const id = crypto.randomUUID()
                    setSaved((old) => ({ ...old, [id]: docs[entry.from] }))
                    setFlows([...flows, { id, name: entry.name, today: 0, live: false }])
                    pick(id)
                    setSide("Flows")
                  }}
                >
                  Use this
                </SwankButton>
              </li>
            ))}
          </ul>
        )}
        {side === "Variables" && (
          <dl className="divide-y divide-border/60 px-4 py-1 text-[13px]">
            {variables.map((entry) => (
              <div key={entry.name} className="py-2.5">
                <dt className="font-medium">@{entry.name}</dt>
                <dd className="truncate text-xs leading-5 text-muted-foreground">{entry.example}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </>
  )
  const linked = (axis: "x" | "y") => doc.links.filter((link) => link.axis === axis)
  const nodesFor = (axis: "x" | "y"): LinkedNode[] =>
    doc.steps.map((entry) => {
      const has = (end: "from" | "to") => linked(axis).some((link) => link[end] === entry.id)
      return {
        id: entry.id,
        label: entry.title,
        x: entry.x,
        y: entry.y,
        width: wide,
        height: heightOf(entry),
        inputs: has("to") || axis === "y" ? undefined : [],
        outputs: has("from") || axis === "y" ? undefined : [],
      }
    })
  const drawn = (axis: "x" | "y"): NodeLink[] =>
    linked(axis).map((link) => {
      const used = path.some((entry) => entry.id === link.from) && path.some((entry) => entry.id === link.to) && !link.aside
      const done = used && statusOf(link.from) === "done" && ["done", "running"].includes(statusOf(link.to) ?? "")
      return { ...link, dashed: !used, live: running && done && statusOf(link.to) === "running", tone: done ? "blue" : "gray" }
    })
  const connect = (axis: "x" | "y") => (ends: { from: string; to: string }) =>
    commit({ ...doc, links: [...doc.links, { id: crypto.randomUUID(), from: ends.from, to: ends.to, axis }] })
  const unlink = (id: string) => commit({ ...doc, links: doc.links.filter((link) => link.id !== id) })
  const zoomed = (by: number) => setView(zoomAt(view, Math.min(2, Math.max(0.3, view.zoom + by)), screen.width / 2, screen.height / 2))
  const count = runs.length

  return (
    <div className="flex h-dvh min-h-0 flex-col overflow-hidden bg-background text-foreground">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border/70 px-3">
        <IconButton label="Flows and steps" small className="lg:hidden" pressed={showLeft} onClick={() => setShowLeft(!showLeft)}>
          <PanelLeft />
        </IconButton>
        <span
          aria-hidden
          className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-teal-600 text-white sm:max-lg:flex lg:hidden max-sm:hidden"
        >
          <Umbrella className="size-4" />
        </span>
        <span className="text-[13px] font-medium max-xl:hidden">Finders Desk</span>
        <span aria-hidden className="text-muted-foreground/50 max-xl:hidden">
          /
        </span>
        <DropdownMenu
          label="Switch flow"
          items={flows.map((entry) => ({ label: entry.name, checked: entry.id === flow, onSelect: () => pick(entry.id) }))}
          trigger={
            <>
              <span className="max-w-40 truncate max-sm:max-w-28">{info.name}</span>
              <ChevronDown className="text-muted-foreground" />
            </>
          }
          triggerProps={{ size: "sm" }}
        />
        <Badge appearance="outline" tone={info.live ? "green" : "gray"} className="max-md:hidden">
          {info.live ? "Live" : "Draft"}
        </Badge>
        <SegmentedControl className="mx-auto max-md:hidden" label="View" options={["Build", "Runs", "Numbers"]} value={tab} onValueChange={setTab} />
        <div className="flex items-center gap-2 max-md:ml-auto">
          <AvatarStack names={["Edda Frost", "Milo Okafor"]} size="size-7" className="max-xl:hidden" />
          <SplitButton
            size="sm"
            loading={running}
            onClick={start}
            items={[
              { label: "Test with sample data", icon: <Play />, onSelect: start },
              {
                label: "Repeat the last run",
                icon: <RotateCcw />,
                onSelect: () => {
                  setRunId(runs[0].id)
                  setShowBottom(true)
                  setAt(0)
                },
              },
            ]}
            className="max-sm:hidden"
          >
            {running ? (
              "Testing"
            ) : (
              <>
                <Play />
                Test run
              </>
            )}
          </SplitButton>
          <SwankButton
            size="sm"
            variant="primary"
            disabled={!changes && info.live}
            onClick={() => {
              setChanges(0)
              setFlows(flows.map((entry) => (entry.id === flow ? { ...entry, live: true } : entry)))
              toast(`${info.name} is up to date`, { description: "New reports use this version.", tone: "success" })
            }}
          >
            Go live
            {changes > 0 && <span className="rounded-sm bg-background/20 px-1 text-xs tabular-nums">{changes}</span>}
          </SwankButton>
          <IconButton label="Test run" small variant="outline" className="sm:hidden" disabled={running} onClick={start}>
            <Play />
          </IconButton>
          <ThemeToggle className="max-sm:hidden" />
        </div>
      </header>
      <div className="relative flex min-h-0 flex-1">
        <IconRail
          mark={<Umbrella />}
          active={area}
          onSelect={(label) => {
            setArea(label)
            if (label === "Flows") setTab("Build")
            if (label === "History") setTab("Runs")
            if (label === "Numbers") setTab("Numbers")
          }}
          items={[
            { label: "Flows", icon: <Waypoints /> },
            { label: "History", icon: <History />, news: true },
            { label: "Numbers", icon: <ChartNoAxesColumn /> },
          ]}
          className="h-auto max-lg:hidden"
        >
          <SwankAvatar name="Edda Frost" className="size-7" />
        </IconRail>
        <aside
          aria-label="Library"
          className={cn(
            "flex w-64 shrink-0 flex-col border-r border-border/70 bg-background max-lg:absolute max-lg:inset-y-0 max-lg:left-0 max-lg:z-30 max-lg:shadow-xl",
            !showLeft && "max-lg:hidden",
            tab !== "Build" && "lg:hidden"
          )}
        >
          {left}
        </aside>

        <main className={cn("flex min-w-0 flex-1 flex-col", tab !== "Build" && "hidden")}>
          <div
            ref={stage}
            className="relative min-h-0 flex-1 bg-muted/35"
            onDragOver={(event) => event.dataTransfer.types.includes(stepDataType) && event.preventDefault()}
            onDrop={(event) => {
              const kind = event.dataTransfer.getData(stepDataType) as StepKind
              if (!kinds[kind]) return
              event.preventDefault()
              const box = stage.current!.getBoundingClientRect()
              add(kind, {
                x: Math.round((event.clientX - box.left - view.x) / view.zoom - wide / 2),
                y: Math.round((event.clientY - box.top - view.y) / view.zoom - 28),
              })
            }}
          >
            <div className={cn("absolute inset-0 overflow-y-auto overscroll-contain px-4 pt-14 pb-20 md:hidden", phoneView !== "List" && "hidden")}>
              <FlowList
                label={`Steps of ${info.name}`}
                steps={doc.steps}
                links={doc.links.map((link) => {
                  const line = drawn(link.axis).find((entry) => entry.id === link.id)
                  return { ...link, dashed: line?.dashed, done: line?.tone === "blue" }
                })}
                nameOf={(entry) => entry.title}
                onAdd={(from, to) => setAdding({ from, to })}
                renderStep={(entry) => (
                  <button
                    type="button"
                    aria-pressed={entry.id === selected}
                    onClick={() => {
                      setSelected(entry.id)
                      setPane("Settings")
                    }}
                    className="block w-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <NodeCard
                      icon={kinds[entry.kind].icon}
                      tone={kinds[entry.kind].tone}
                      title={entry.title}
                      subtitle={entry.detail}
                      status={statusOf(entry.id)}
                      selected={entry.id === selected}
                      skipped={!entry.on || (!running && !path.includes(entry))}
                    />
                  </button>
                )}
              />
            </div>
            <SegmentedControl
              label="Show the steps as"
              options={["List", "Map"]}
              value={phoneView}
              onValueChange={setPhoneView}
              className="absolute top-3 right-3 z-10 bg-muted md:hidden dark:bg-muted"
            />
            <InfiniteCanvas
              label={`Steps of ${info.name}`}
              className={cn("size-full", phoneView === "List" && "max-md:hidden")}
              items={[]}
              renderItem={() => null}
              onItemChange={() => {}}
              selected={selected}
              onSelect={setSelected}
              view={view}
              onViewChange={setView}
            >
              <NodeLinks nodes={nodesFor("x")} links={drawn("x")} zoom={view.zoom} onRemove={unlink} onConnect={connect("x")}>
                <NodeLinks direction="down" nodes={nodesFor("y")} links={drawn("y")} zoom={view.zoom} onRemove={unlink} onConnect={connect("y")}>
                  {doc.steps.map((entry) => (
                    <CanvasObject
                      key={entry.id}
                      label={entry.title}
                      x={entry.x}
                      y={entry.y}
                      width={wide}
                      height={heightOf(entry)}
                      onSelect={() => {
                        setSelected(entry.id)
                        setPane("Settings")
                      }}
                      onMove={(x, y) => {
                        const next = { ...doc, steps: doc.steps.map((item) => (item.id === entry.id ? { ...item, x, y } : item)) }
                        if (dragging.current) return setDoc(next)
                        dragging.current = true
                        commit(next)
                      }}
                      onMoveEnd={() => {
                        dragging.current = false
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Delete" || event.key === "Backspace") remove(entry.id)
                      }}
                      className="rounded-2xl"
                    >
                      <NodeCard
                        className="h-full"
                        icon={kinds[entry.kind].icon}
                        tone={kinds[entry.kind].tone}
                        title={entry.title}
                        subtitle={entry.detail}
                        rows={entry.rows}
                        status={statusOf(entry.id)}
                        selected={entry.id === selected}
                        skipped={!entry.on || (!running && !path.includes(entry))}
                        footer={{ label: "Usually takes", value: entry.kind === "wait" ? "7 days" : time(entry.ms) }}
                      />
                    </CanvasObject>
                  ))}
                </NodeLinks>
              </NodeLinks>
              {flow === "match" && (
                <StickyNote
                  x={304}
                  y={0}
                  width={210}
                  color="yellow"
                  tilt={-1.5}
                  author="Milo"
                  text="80 is strict on purpose. At 70 we sent six people the wrong scarf."
                />
              )}
            </InfiniteCanvas>
            <p className="pointer-events-none absolute top-4 left-5 text-[13px] text-muted-foreground">
              {running ? `Step ${Math.min(at + 1, path.length)} of ${path.length}` : `${doc.steps.length} steps, ${info.today} runs today`}
            </p>
            <CanvasMinimap
              className="absolute bottom-3 left-3 max-sm:hidden"
              width={112}
              height={80}
              view={view}
              screen={screen}
              onViewChange={setView}
              items={doc.steps.map((entry) => ({
                id: entry.id,
                x: entry.x,
                y: entry.y,
                width: wide,
                height: heightOf(entry),
                color: entry.id === selected ? "var(--brand-500)" : undefined,
              }))}
            />
            <div className="absolute bottom-3 left-33 flex items-center rounded-xl bg-popover p-1 shadow-md ring-1 ring-border max-sm:left-3">
              <span className={cn("flex items-center", phoneView === "List" && "max-md:hidden")}>
                <IconButton small label="Zoom out" onClick={() => zoomed(-0.1)}>
                  <Minus />
                </IconButton>
                <button
                  type="button"
                  aria-label="Fit everything"
                  onClick={() => fit()}
                  className="h-7 w-12 rounded-md text-xs font-medium tabular-nums outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {Math.round(view.zoom * 100)}%
                </button>
                <IconButton small label="Zoom in" onClick={() => zoomed(0.1)}>
                  <Plus />
                </IconButton>
                <span aria-hidden className="mx-1 h-4 w-px bg-border" />
              </span>
              <IconButton small label="Undo" disabled={!past.length} onClick={undo}>
                <Undo2 />
              </IconButton>
              <IconButton small label="Redo" disabled={!future.length} onClick={redo}>
                <Redo2 />
              </IconButton>
            </div>
            <SwankButton variant="primary" className="absolute right-3 bottom-3 md:hidden" onClick={() => setAdding({})}>
              <Plus />
              Add step
            </SwankButton>
            <div className="absolute right-3 bottom-3 max-md:hidden">
              <DropdownMenu
                label="Add a step"
                placement="top-end"
                trigger={
                  <>
                    <Plus />
                    Add step
                  </>
                }
                triggerProps={{ variant: "primary" }}
                items={palette.map((group) => ({
                  label: group.label,
                  items: group.steps.map((entry) => ({ label: entry.label, icon: entry.icon, onSelect: () => add(entry.id as StepKind) })),
                }))}
              />
            </div>
          </div>

          <section aria-label="Runs" className={cn("shrink-0 border-t border-border/70 bg-background", showBottom && "h-56 max-md:h-72")}>
            <UnderlineTabs
              label="Run details"
              className={cn("px-4", !showBottom && "border-transparent")}
              value={bottom}
              onValueChange={(value) => {
                setBottom(value)
                setShowBottom(true)
              }}
              tabs={[
                { value: "Timeline", label: "Timeline" },
                { value: "Log", label: "Log", count: reached * 2 },
                { value: "Data", label: "Data" },
              ]}
              trailing={
                <>
                  <span
                    role="status"
                    className={cn("text-xs text-muted-foreground tabular-nums max-sm:hidden", !running && run.failed && tones.red.text)}
                  >
                    {running ? "Running" : run.failed ? `Stopped after ${time(total)}` : `Finished in ${time(total)}`}
                  </span>
                  <IconButton
                    small
                    label={showBottom ? "Hide the run" : "Show the run"}
                    aria-expanded={showBottom}
                    onClick={() => setShowBottom(!showBottom)}
                  >
                    <ChevronDown className={cn("transition-[rotate] motion-reduce:transition-none", !showBottom && "rotate-180")} />
                  </IconButton>
                </>
              }
            />
            {showBottom && (
              <div className="flex h-[calc(100%-2.75rem)] min-h-0">
                <ul
                  aria-label="Latest runs"
                  className="w-60 shrink-0 space-y-px overflow-y-auto border-r border-border/70 p-2 text-[13px] max-md:hidden"
                >
                  {runs.slice(0, 20).map((entry) => (
                    <li key={entry.id}>
                      <button
                        type="button"
                        disabled={running}
                        aria-current={entry.id === runId || undefined}
                        onClick={() => setRunId(entry.id)}
                        className="flex h-8 w-full items-center gap-2.5 rounded-lg px-2 text-left outline-none hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring aria-[current]:bg-foreground/7"
                      >
                        <span className="text-xs text-muted-foreground tabular-nums">{entry.id}</span>
                        <span className="min-w-0 flex-1 truncate">{entry.who}</span>
                        {entry.failed ? (
                          <span aria-label="Failed" className={cn("flex size-4.5 items-center justify-center rounded-full", tones.red.soft)}>
                            <X className="size-3" />
                          </span>
                        ) : (
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {time(path.reduce((sum, item) => sum + item.ms, 0) * entry.pace)}
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="min-w-0 flex-1 overflow-auto px-4 py-3">
                  {bottom === "Timeline" && (
                    <TimeLanes
                      label="Time for each step"
                      className="min-w-[420px]"
                      labelWidth={164}
                      laneHeight={22}
                      start={0}
                      end={scale}
                      formatTick={(value) => `${(value / 1000).toFixed(1)} s`}
                      selected={selected}
                      onSelect={setSelected}
                      lanes={spans.map(({ step: entry, start: from, end }, i) => ({
                        id: entry.id,
                        label: entry.title,
                        bars:
                          i > reached || (!running && i > reached - 1 && i !== failedAt)
                            ? []
                            : [
                                {
                                  id: entry.id,
                                  start: from,
                                  end: Math.max(end, from + scale * 0.006),
                                  live: running && i === at,
                                  tone: i === failedAt && !running ? "red" : "blue",
                                  title: `${entry.title}, ${time(end - from)}`,
                                },
                              ],
                      }))}
                    />
                  )}
                  {bottom === "Log" && (
                    <ol className="space-y-1 font-mono text-xs leading-5">
                      {spans.slice(0, reached).flatMap(({ step: entry, start: from, end }) => [
                        <li key={`${entry.id}a`}>
                          <span className="mr-3 text-muted-foreground tabular-nums">{(from / 1000).toFixed(3)}</span>
                          {entry.title} started
                        </li>,
                        <li key={`${entry.id}b`}>
                          <span className="mr-3 text-muted-foreground tabular-nums">{(end / 1000).toFixed(3)}</span>
                          {entry.title} done in {time(end - from)}
                        </li>,
                      ])}
                      {!running && run.failed && <li className={tones.red.text}>The shelf printer is out of labels. Nobody was written to.</li>}
                    </ol>
                  )}
                  {bottom === "Data" && (
                    <dl className="grid max-w-xl grid-cols-[10rem_1fr] gap-y-1.5 text-[13px]">
                      {variables.map((entry) => (
                        <React.Fragment key={entry.name}>
                          <dt className="text-muted-foreground">{entry.name}</dt>
                          <dd className="truncate">{entry.name === "report.name" && run.id < 872 ? run.who : entry.example}</dd>
                        </React.Fragment>
                      ))}
                    </dl>
                  )}
                </div>
              </div>
            )}
          </section>
        </main>

        {tab === "Runs" && (
          <main className="min-w-0 flex-1 overflow-y-auto">
            <div className="mx-auto max-w-3xl px-5 py-8">
              <h1 className="text-xl font-semibold">Runs of {info.name}</h1>
              <p className="mt-1 text-[13px] text-muted-foreground">
                {runs.filter((entry) => entry.failed).length} of the last {count} stopped early.
              </p>
              <ul className="mt-6 divide-y divide-border/60 rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
                {runs.map((entry) => (
                  <li key={entry.id} className="flex h-12 items-center gap-3 px-4">
                    <span className="w-9 text-muted-foreground tabular-nums">{entry.id}</span>
                    <span className="min-w-0 flex-1 truncate font-medium">{entry.who}</span>
                    <Badge appearance="outline" tone={entry.failed ? "red" : "green"}>
                      {entry.failed ? "Stopped" : "Done"}
                    </Badge>
                    <SwankButton
                      size="sm"
                      onClick={() => {
                        setRunId(entry.id)
                        setTab("Build")
                        setShowBottom(true)
                      }}
                    >
                      Open
                    </SwankButton>
                  </li>
                ))}
              </ul>
            </div>
          </main>
        )}
        {tab === "Numbers" && (
          <main className="min-w-0 flex-1 overflow-y-auto">
            <div className="mx-auto max-w-4xl space-y-4 px-5 py-8">
              <h1 className="mb-5 text-xl font-semibold">How {info.name.toLowerCase()} is doing</h1>
              <StatGroup>
                <StatCard label="Things given back" value="318" change={12} comparison="vs. November" trend={[4, 5, 5, 7, 6, 9]} />
                <StatCard label="Days until a match" value="2.6" change={-18} comparison="vs. November" invert trend={[8, 7, 7, 5, 4, 4]} />
              </StatGroup>
              <BarChart
                title="Reports by day"
                primaryLabel="This week"
                secondaryLabel="Last week"
                data={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label, i) => ({
                  label,
                  primary: [44, 51, 63, 38, 72, 85, 29][i],
                  secondary: [39, 47, 42, 45, 66, 70, 31][i],
                }))}
              />
            </div>
          </main>
        )}

        {current && tab === "Build" && (
          <aside
            aria-label="Step settings"
            className="flex w-80 shrink-0 flex-col border-l border-border/70 bg-background max-xl:absolute max-xl:inset-y-0 max-xl:right-0 max-xl:z-30 max-xl:shadow-xl max-sm:w-full"
          >
            <UnderlineTabs
              label="Step"
              className="px-4"
              value={pane}
              onValueChange={setPane}
              tabs={[
                { value: "Settings", label: "Settings" },
                { value: "Test", label: "Test" },
                { value: "About", label: "About" },
              ]}
              trailing={
                <IconButton small label="Close" onClick={() => setSelected(undefined)}>
                  <X />
                </IconButton>
              }
            />
            <div className="min-h-0 flex-1 overflow-y-auto">
              <div className="flex items-center gap-3 border-b border-border/70 px-4 py-3">
                <span
                  aria-hidden
                  className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl [&_svg]:size-4.5", tones[kinds[current.kind].tone].soft)}
                >
                  {kinds[current.kind].icon}
                </span>
                <div className="min-w-0 flex-1">
                  <input
                    aria-label="Step name"
                    value={current.title}
                    onChange={(event) => patch(current.id, { title: event.target.value })}
                    className="w-full truncate rounded-sm bg-transparent text-[13px] leading-5 font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <p className="text-xs text-muted-foreground">
                    {path.includes(current) ? `Step ${path.indexOf(current) + 1} of ${path.length}` : "Not on the way of this run"}
                  </p>
                </div>
                <Switch aria-label="Use this step" checked={current.on} onCheckedChange={(on) => patch(current.id, { on })} />
              </div>
              {pane === "Settings" &&
                (thinks(current.kind) ? (
                  <div className="divide-y divide-border/70 [&>*]:p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="text-muted-foreground">Model</span>
                        <MenuSelect
                          label="Model"
                          align="end"
                          value={current.model}
                          onValueChange={(model) => patch(current.id, { model, detail: `${model} model` })}
                          options={[
                            { value: "Quick", description: "For labels and short notes" },
                            { value: "Balanced", description: "For most letters" },
                            { value: "Careful", description: "Slower, for hard cases" },
                          ]}
                        />
                      </div>
                      <Slider
                        label="Freedom"
                        min={0}
                        max={1}
                        step={0.1}
                        value={current.freedom}
                        onValueChange={(freedom) => patch(current.id, { freedom })}
                        format={(value) => value.toFixed(1)}
                      />
                      <Slider
                        label="Longest reply"
                        min={20}
                        max={400}
                        step={20}
                        value={current.words}
                        onValueChange={(words) => patch(current.id, { words })}
                        format={(value) => `${value} words`}
                      />
                    </div>
                    <div>
                      <h3 className="mb-2 text-[13px] font-medium">Prompt</h3>
                      <PromptEditor
                        label="Prompt"
                        value={current.prompt}
                        onValueChange={(prompt) => patch(current.id, { prompt })}
                        variables={variables.map((entry) => entry.name)}
                        max={1500}
                      />
                    </div>
                    <OutputFields fields={current.fields} onFieldsChange={(fields) => patch(current.id, { fields })} />
                  </div>
                ) : (
                  <div className="space-y-3 p-4">
                    {current.rows.map((row, i) => (
                      <TextField
                        key={i}
                        label={row.label}
                        value={row.value}
                        onValueChange={(value) => patch(current.id, { rows: current.rows.map((item, j) => (i === j ? { ...item, value } : item)) })}
                      />
                    ))}
                  </div>
                ))}
              {pane === "Test" &&
                (tested === current.id ? (
                  <div className="space-y-4 p-4 text-[13px]">
                    <p className={cn("font-medium", tones.green.text)}>Worked in {time(current.ms)}</p>
                    {thinks(current.kind) ? (
                      <>
                        <div>
                          <h3 className="mb-1 text-xs text-muted-foreground">The model reads</h3>
                          <p className="rounded-xl bg-muted/60 p-3 leading-5">{fill(current.prompt) || "An empty prompt"}</p>
                        </div>
                        <div>
                          <h3 className="mb-1 text-xs text-muted-foreground">The model returns</h3>
                          <p className="rounded-xl bg-muted/60 p-3 leading-5">
                            {current.kind === "sort"
                              ? "Folding"
                              : "Hello Tilde, something like your case came in on tram 6. Before we hand it over, can you tell us what is tucked in the lid?"}
                          </p>
                        </div>
                      </>
                    ) : (
                      <dl className="space-y-2">
                        {current.rows.map((row) => (
                          <div key={row.label}>
                            <dt className="text-xs text-muted-foreground">{row.label}</dt>
                            <dd>{fill(row.value)}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                ) : (
                  <EmptyState icon={<FlaskConical />} title="Not tested yet" description="Run this step alone, with a sample report." />
                ))}
              {pane === "About" && (
                <div className="space-y-4 p-4 text-[13px] leading-5">
                  <p className="text-muted-foreground">
                    {kinds[current.kind].hint}. It usually takes {current.kind === "wait" ? "7 days" : time(current.ms)}.
                  </p>
                  <div>
                    <h3 className="mb-1.5 font-medium">Goes to</h3>
                    <ul className="space-y-1.5">
                      {doc.links
                        .filter((link) => link.from === current.id)
                        .map((link) => {
                          const next = doc.steps.find((entry) => entry.id === link.to)!
                          return (
                            <li key={link.id}>
                              <SwankButton size="sm" className="w-full justify-start" onClick={() => setSelected(next.id)}>
                                <ArrowRight className="text-muted-foreground" />
                                {next.title}
                                {link.label && <span className="ml-auto font-normal text-muted-foreground">{link.label}</span>}
                              </SwankButton>
                            </li>
                          )
                        })}
                      {!doc.links.some((link) => link.from === current.id) && <li className="text-muted-foreground">Nothing. The run ends here.</li>}
                    </ul>
                  </div>
                </div>
              )}
            </div>
            <div className="flex gap-2 border-t border-border/70 p-3">
              <SwankButton variant="primary" className="flex-1" loading={testing} onClick={() => setTesting(true)}>
                <Play />
                Try this step
              </SwankButton>
              <DropdownMenu
                label="More"
                placement="top-end"
                trigger={<Ellipsis />}
                triggerProps={{ size: "icon", "aria-label": "More" }}
                items={[
                  {
                    label: "Make a copy",
                    icon: <Copy />,
                    onSelect: () => {
                      const id = crypto.randomUUID()
                      commit({ ...doc, steps: [...doc.steps, { ...current, id, x: current.x + 32, y: current.y + 32 }] })
                      setSelected(id)
                    },
                  },
                  "separator",
                  { label: "Remove", icon: <Trash2 />, danger: true, onSelect: () => remove(current.id) },
                ]}
              />
            </div>
          </aside>
        )}
      </div>
      <SideSheet open={!!adding} onOpenChange={(open) => !open && setAdding(undefined)} side="bottom" title="Add a step">
        <StepPalette title="Kinds of step" groups={palette} onAdd={(entry) => add(entry.id as StepKind)} />
      </SideSheet>
      <Toaster />
    </div>
  )
}
