"use client"

import * as React from "react"
import {
  ArrowDown,
  ArrowUp,
  Bell,
  Check,
  Circle,
  Copy,
  Download,
  Eye,
  EyeOff,
  Hand,
  House,
  LayoutTemplate,
  Leaf,
  Lock,
  LockOpen,
  MessageCircle,
  Monitor,
  MousePointer2,
  Palette,
  Scan,
  Smartphone,
  Sprout,
  Square,
  StickyNote,
  Trash2,
  TypeIcon,
  Undo2,
  X,
} from "lucide-react"

import { AvatarStack, SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { CommentBody, type ThreadComment } from "@/components/swank/comment-thread"
import { EmptyState } from "@/components/swank/empty-state"
import { IconButton } from "@/components/swank/icon-button"
import { type CanvasItem, type CanvasView, InfiniteCanvas, zoomAt, ZoomControls } from "@/components/swank/infinite-canvas"
import { LiveCursor } from "@/components/swank/live-cursor"
import { Separator } from "@/components/swank/separator"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Kind = "screen" | "hero" | "swatches" | "rectangle" | "ellipse" | "note" | "text"
type Shape = CanvasItem & {
  kind: Kind
  fill: string
  opacity: number
  radius: number
  text?: string
  hidden?: boolean
  screen?: "today" | "plant" | "remind" | "guide" | "week"
}
type Tool = "select" | "pan" | "rectangle" | "ellipse" | "note" | "text" | "comment"
type Pin = { id: string; x: number; y: number; comments: ThreadComment[] }

const make = (id: string, label: string, kind: Kind, box: [number, number, number, number], fill: string, more: Partial<Shape> = {}): Shape => ({
  id,
  label,
  kind,
  x: box[0],
  y: box[1],
  width: box[2],
  height: box[3],
  fill,
  opacity: 100,
  radius: 0,
  ...more,
})
const firstShapes: Shape[] = [
  make("hero", "Website / Hero", "hero", [0, 0, 560, 330], "#f1f5e9", { radius: 12 }),
  make("today", "App / Today", "screen", [620, 0, 214, 430], "#ffffff", { radius: 28, screen: "today" }),
  make("plant", "App / Plant", "screen", [874, 0, 214, 430], "#1f3d2b", { radius: 28, screen: "plant" }),
  make("remind", "App / Reminder", "screen", [1128, 0, 214, 430], "#ffffff", { radius: 28, screen: "remind" }),
  make("swatches", "Color palette", "swatches", [0, 390, 340, 120], "#ffffff", { radius: 12 }),
  make("note1", "Note from Leela", "note", [380, 380, 170, 130], "#fde68a", {
    radius: 6,
    text: "Can the leaf be the only green thing on this screen?",
  }),
  make("blob", "Accent circle", "ellipse", [460, 470, 72, 72], "#f59e0b"),
  make("guide", "Website / Guides", "hero", [0, 570, 560, 300], "#1f3d2b", { radius: 12, screen: "guide" }),
  make("week", "Tablet / Week", "hero", [620, 490, 722, 380], "#ffffff", { radius: 20, screen: "week" }),
  make("title", "Section title", "text", [0, -88, 420, 40], "#64748b", { text: "Spring release, round 2" }),
]
const firstPins: Pin[] = [
  {
    id: "p1",
    x: 500,
    y: 60,
    comments: [
      { id: "c1", author: "Leela Varma", time: "12 min ago", body: "The headline wraps badly on tablets. Shorter?" },
      { id: "c2", author: "Ryo Tanabe", time: "8 min ago", body: "@Leela I have a version that fits on one line." },
    ],
  },
  {
    id: "p2",
    x: 1070,
    y: 250,
    comments: [{ id: "c3", author: "Ryo Tanabe", time: "Yesterday", body: "Love this card. Ready to hand over from my side." }],
  },
]
const pages = ["Round 2", "Round 1", "Icons", "Archive"]
const people = [
  {
    name: "Leela",
    color: "#7c3aed",
    path: [
      [470, 210],
      [330, 120],
      [420, 420],
      [520, 460],
    ],
    says: [undefined, "Trying a shorter line", undefined, undefined],
  },
  {
    name: "Ryo",
    color: "#c2410c",
    path: [
      [980, 150],
      [1180, 260],
      [1040, 380],
      [900, 470],
    ],
    says: [undefined, undefined, "Nudging this down", undefined],
  },
]
const tools: { id: Tool; label: string; icon: React.ReactNode; keys: string }[] = [
  { id: "select", label: "Move", icon: <MousePointer2 />, keys: "v" },
  { id: "pan", label: "Hand", icon: <Hand />, keys: "h" },
  { id: "rectangle", label: "Rectangle", icon: <Square />, keys: "r" },
  { id: "ellipse", label: "Ellipse", icon: <Circle />, keys: "o" },
  { id: "text", label: "Text", icon: <TypeIcon />, keys: "t" },
  { id: "note", label: "Sticky note", icon: <StickyNote />, keys: "n" },
  { id: "comment", label: "Comment", icon: <MessageCircle />, keys: "c" },
]
const colors = [
  { name: "Leaf", value: "#2f6b45" },
  { name: "Moss", value: "#a3b18a" },
  { name: "Sun", value: "#f59e0b" },
  { name: "Clay", value: "#c2410c" },
  { name: "Sky", value: "#7dd3fc" },
  { name: "Butter", value: "#fde68a" },
  { name: "Ink", value: "#1c1917" },
  { name: "Paper", value: "#ffffff" },
]
const kindIcon: Record<Kind, React.ReactNode> = {
  screen: <Smartphone />,
  hero: <Monitor />,
  swatches: <Palette />,
  rectangle: <Square />,
  ellipse: <Circle />,
  note: <StickyNote />,
  text: <TypeIcon />,
}
const home = { x: 60, y: 130, zoom: 0.62 }

export function DesignSpace() {
  const [shapes, setShapes] = React.useState(firstShapes)
  const [selected, setSelected] = React.useState<string | undefined>("plant")
  const [tool, setTool] = React.useState<Tool>("select")
  const [view, setView] = React.useState<CanvasView>(home)
  const [page, setPage] = React.useState(pages[0])
  const [pins, setPins] = React.useState(firstPins)
  const [openPin, setOpenPin] = React.useState<string>()
  const [showComments, setShowComments] = React.useState(true)
  const [tick, setTick] = React.useState(0)
  const past = React.useRef<{ list: Shape[][]; at: number }>({ list: [], at: 0 })
  const stage = React.useRef<HTMLDivElement>(null)
  const current = shapes.find((shape) => shape.id === selected)
  const pin = pins.find((entry) => entry.id === openPin)

  // Teammates move on a loop. Feed real positions from your presence service instead.
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setInterval(() => setTick((old) => old + 1), 2200)
    return () => clearInterval(timer)
  }, [])

  // Shows the whole file, or one phone frame on small screens.
  const fit = () => {
    const [width, height] = [stage.current?.clientWidth ?? 0, stage.current?.clientHeight ?? 0]
    if (width < 700) return setView({ x: width / 2 - 981 * 0.8, y: 90, zoom: 0.8 })
    const zoom = Math.min(1, (width - 80) / 1342, (height - 130) / 958)
    setView({ x: (width - 1342 * zoom) / 2, y: 40 + 88 * zoom, zoom })
  }
  React.useEffect(fit, [])

  const commit = (next: Shape[]) => {
    // Changes within half a second count as one step.
    if (Date.now() - past.current.at > 500) past.current.list = [...past.current.list.slice(-49), shapes]
    past.current.at = Date.now()
    setShapes(next)
  }
  const undo = () => {
    const last = past.current.list.pop()
    if (last) setShapes(last)
    past.current.at = 0
  }
  const change = (id: string, patch: Partial<Shape>) => commit(shapes.map((shape) => (shape.id === id ? { ...shape, ...patch } : shape)))
  const remove = (id: string) => {
    commit(shapes.filter((shape) => shape.id !== id))
    setSelected(undefined)
  }
  const duplicate = (shape: Shape) => {
    const copy = { ...shape, id: crypto.randomUUID(), label: `${shape.label} copy`, x: shape.x + 24, y: shape.y + 24 }
    commit([...shapes, copy])
    setSelected(copy.id)
  }
  const reorder = (id: string, by: 1 | -1) => {
    const at = shapes.findIndex((shape) => shape.id === id)
    const next = [...shapes]
    const [moved] = next.splice(at, 1)
    next.splice(Math.max(0, Math.min(next.length, at + by)), 0, moved)
    commit(next)
  }
  const place = (x: number, y: number) => {
    setTool("select")
    if (tool === "comment") {
      const id = crypto.randomUUID()
      setPins([...pins, { id, x, y, comments: [] }])
      setShowComments(true)
      return setOpenPin(id)
    }
    const id = crypto.randomUUID()
    const added = {
      rectangle: make(id, "Rectangle", "rectangle", [x - 70, y - 45, 140, 90], "#7dd3fc", { radius: 8 }),
      ellipse: make(id, "Ellipse", "ellipse", [x - 50, y - 50, 100, 100], "#a3b18a"),
      text: make(id, "Text", "text", [x, y - 16, 220, 36], "#64748b", { text: "Type something" }),
      note: make(id, "Your note", "note", [x - 80, y - 60, 160, 120], "#bae6fd", { radius: 6, text: "" }),
    }[tool as "rectangle"]
    if (!added) return
    commit([...shapes, added])
    setSelected(id)
  }
  const onKeyDown = (event: React.KeyboardEvent) => {
    if ((event.target as HTMLElement).closest("input, textarea, [role=menu]")) return
    if ((event.metaKey || event.ctrlKey) && event.key === "z") undo()
    else if ((event.metaKey || event.ctrlKey) && event.key === "d" && current) duplicate(current)
    else if (event.metaKey || event.ctrlKey || event.altKey) return
    else {
      const match = tools.find((entry) => entry.keys === event.key.toLowerCase())
      if (!match) return
      setTool(match.id)
    }
    event.preventDefault()
  }
  const zoomTo = (zoom: number) => setView(zoomAt(view, zoom, (stage.current?.clientWidth ?? 0) / 2, (stage.current?.clientHeight ?? 0) / 2))
  const label = (text: string) => <h2 className="px-3 pt-3 pb-1.5 text-xs font-medium text-muted-foreground">{text}</h2>

  return (
    <div className="flex h-dvh flex-col bg-background text-[13px] text-foreground" onKeyDown={onKeyDown}>
      <header className="flex h-12 shrink-0 items-center gap-2 border-b border-border/70 px-3">
        <span aria-hidden className="flex size-6 items-center justify-center rounded-md bg-emerald-600 text-white">
          <Sprout className="size-3.5" />
        </span>
        <h1 className="truncate font-medium">
          <span className="text-muted-foreground max-sm:hidden">Fernly / </span>Plant app
        </h1>
        <Badge className="max-md:hidden">Draft</Badge>
        <div className="ml-auto flex items-center gap-1.5">
          <AvatarStack names={["Leela Varma", "Ryo Tanabe", "Ana Beck", "Idris Kaplan"]} max={3} className="mr-1 max-sm:hidden" />
          <IconButton label="Undo" keys="mod+z" onClick={undo}>
            <Undo2 />
          </IconButton>
          <IconButton label="Show comments" pressed={showComments} onClick={() => setShowComments(!showComments)}>
            <MessageCircle />
          </IconButton>
          <ThemeToggle />
          <SwankButton
            variant="primary"
            onClick={() => toast("Link copied", { description: "Anyone in Fernly can edit this file.", tone: "success" })}
          >
            Share
          </SwankButton>
        </div>
      </header>
      <div className="flex min-h-0 flex-1">
        <aside aria-label="Pages and layers" className="hidden w-56 shrink-0 flex-col overflow-y-auto border-r border-border/70 pb-3 md:flex">
          {label("Pages")}
          <ul className="px-1.5">
            {pages.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  aria-current={page === name ? "page" : undefined}
                  onClick={() => {
                    setPage(name)
                    setSelected(undefined)
                  }}
                  className="flex h-7 w-full items-center gap-2 rounded-md px-2 text-left outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring aria-[current]:font-medium"
                >
                  <Check aria-hidden className={cn("size-3", page !== name && "opacity-0")} />
                  {name}
                </button>
              </li>
            ))}
          </ul>
          <Separator className="my-2" />
          {label("Layers")}
          <ul className="px-1.5">
            {page === pages[0] &&
              shapes.toReversed().map((shape) => (
                <li
                  key={shape.id}
                  className={cn(
                    "group/layer flex h-7 items-center rounded-md pr-1 hover:bg-foreground/5",
                    shape.id === selected && "bg-brand-500/12 hover:bg-brand-500/12"
                  )}
                >
                  <button
                    type="button"
                    aria-pressed={shape.id === selected}
                    onClick={() => setSelected(shape.id)}
                    className={cn(
                      "flex h-full min-w-0 flex-1 items-center gap-2 rounded-md px-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-muted-foreground",
                      shape.hidden && "opacity-45"
                    )}
                  >
                    {kindIcon[shape.kind]}
                    <span className="truncate">{shape.label}</span>
                  </button>
                  <LayerToggle
                    on={shape.locked}
                    label={`${shape.locked ? "Unlock" : "Lock"} ${shape.label}`}
                    onClick={() => change(shape.id, { locked: !shape.locked })}
                  >
                    {shape.locked ? <Lock /> : <LockOpen />}
                  </LayerToggle>
                  <LayerToggle
                    on={shape.hidden}
                    label={`${shape.hidden ? "Show" : "Hide"} ${shape.label}`}
                    onClick={() => change(shape.id, { hidden: !shape.hidden })}
                  >
                    {shape.hidden ? <EyeOff /> : <Eye />}
                  </LayerToggle>
                </li>
              ))}
            {page !== pages[0] && <li className="px-2 py-1 text-muted-foreground">No layers yet</li>}
          </ul>
        </aside>

        <main ref={stage} className="relative min-w-0 flex-1">
          <InfiniteCanvas
            className="h-full"
            label={`${page} canvas`}
            items={page === pages[0] ? shapes.filter((shape) => !shape.hidden) : []}
            selected={selected}
            onSelect={(id) => {
              setSelected(id)
              setOpenPin(undefined)
            }}
            onItemChange={change}
            onRemove={remove}
            mode={tool === "select" || tool === "pan" ? tool : "place"}
            onPlace={place}
            view={view}
            onViewChange={setView}
            renderItem={(shape, active) => <Drawing shape={shape} active={active} zoom={view.zoom} onText={(text) => change(shape.id, { text })} />}
          >
            {page === pages[0] && (
              <>
                {showComments &&
                  pins.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      aria-label={entry.comments[0] ? `Comment by ${entry.comments[0].author}` : "New comment"}
                      aria-expanded={openPin === entry.id}
                      onClick={() => setOpenPin(openPin === entry.id ? undefined : entry.id)}
                      className="absolute z-10 origin-bottom-left rounded-full rounded-bl-sm bg-white p-1 shadow-md ring-1 ring-black/10 outline-none focus-visible:ring-2 focus-visible:ring-brand-500 aria-expanded:bg-brand-500"
                      style={{ left: entry.x, top: entry.y, transform: `translateY(-100%) scale(${1 / view.zoom})` }}
                    >
                      <SwankAvatar name={entry.comments[0]?.author ?? "Ana Beck"} className="size-6 text-[9px]" />
                    </button>
                  ))}
                {people.map((person) => {
                  const [x, y] = person.path[tick % person.path.length]
                  return (
                    <LiveCursor
                      key={person.name}
                      name={person.name}
                      color={person.color}
                      x={x}
                      y={y}
                      scale={1 / view.zoom}
                      message={person.says[tick % person.path.length]}
                    />
                  )
                })}
              </>
            )}
          </InfiniteCanvas>
          {page !== pages[0] && (
            <EmptyState
              className="pointer-events-none absolute inset-0 m-auto h-fit max-w-xs"
              icon={<LayoutTemplate />}
              title={`${page} is empty`}
              description="Pick a tool below on Round 2 to keep drawing, or invite someone to start here."
            />
          )}
          {pin && showComments && (
            <div
              role="dialog"
              aria-label="Comment thread"
              className="absolute top-3 right-3 z-30 w-72 max-w-[calc(100%-1.5rem)] rounded-2xl bg-popover p-3 shadow-xl ring-1 ring-border"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-medium">{pin.comments.length ? "Comment" : "New comment"}</span>
                <span className="flex">
                  <IconButton
                    small
                    label="Resolve"
                    onClick={() => {
                      setPins(pins.filter((entry) => entry.id !== pin.id))
                      setOpenPin(undefined)
                      toast("Comment resolved", { tone: "success", action: { label: "Undo", onClick: () => setPins(pins) } })
                    }}
                  >
                    <Check />
                  </IconButton>
                  <IconButton
                    small
                    label="Close"
                    onClick={() => {
                      setPins(pins.filter((entry) => entry.comments.length))
                      setOpenPin(undefined)
                    }}
                  >
                    <X />
                  </IconButton>
                </span>
              </div>
              <div className="max-h-64 space-y-3 overflow-y-auto">
                {pin.comments.map((comment) => (
                  <CommentBody key={comment.id} comment={comment} />
                ))}
              </div>
              <ReplyBox
                key={pin.id}
                onSend={(body) =>
                  setPins(
                    pins.map((entry) =>
                      entry.id === pin.id
                        ? { ...entry, comments: [...entry.comments, { id: crypto.randomUUID(), author: "Ana Beck", time: "Just now", body }] }
                        : entry
                    )
                  )
                }
              />
            </div>
          )}
          <div
            role="toolbar"
            aria-label="Tools"
            className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 gap-0.5 rounded-2xl bg-background p-1 shadow-lg ring-1 ring-border max-sm:bottom-14"
          >
            {tools.map((entry) => (
              <IconButton
                key={entry.id}
                label={entry.label}
                keys={entry.keys}
                pressed={tool === entry.id}
                onClick={() => setTool(entry.id)}
                className="size-9 rounded-xl aria-pressed:bg-brand-600 aria-pressed:text-white [&_svg]:size-4"
              >
                {entry.icon}
              </IconButton>
            ))}
          </div>
          <ZoomControls className="absolute right-3 bottom-3 z-20" zoom={view.zoom} onZoom={zoomTo} onReset={fit} />
        </main>

        <aside aria-label="Properties" className="hidden w-60 shrink-0 overflow-y-auto border-l border-border/70 lg:block">
          {current ? (
            <div className="divide-y divide-border/70">
              <div className="flex items-center gap-2 p-3 [&>svg]:size-3.5 [&>svg]:text-muted-foreground">
                {kindIcon[current.kind]}
                <input
                  aria-label="Layer name"
                  value={current.label}
                  onChange={(event) => change(current.id, { label: event.target.value })}
                  className="min-w-0 flex-1 rounded-md bg-transparent font-medium outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div className="flex gap-0.5 p-2">
                <IconButton label="Bring forward" onClick={() => reorder(current.id, 1)}>
                  <ArrowUp />
                </IconButton>
                <IconButton label="Send backward" onClick={() => reorder(current.id, -1)}>
                  <ArrowDown />
                </IconButton>
                <IconButton label="Duplicate" keys="mod+d" onClick={() => duplicate(current)}>
                  <Copy />
                </IconButton>
                <IconButton label="Delete" onClick={() => remove(current.id)}>
                  <Trash2 />
                </IconButton>
              </div>
              <section className="pb-3">
                {label("Layout")}
                <div className="grid grid-cols-2 gap-2 px-3">
                  {(
                    [
                      ["X", "x"],
                      ["Y", "y"],
                      ["W", "width"],
                      ["H", "height"],
                    ] as const
                  ).map(([short, key]) => (
                    <Measure
                      key={key}
                      short={short}
                      label={key}
                      value={current[key]}
                      onChange={(value) => change(current.id, { [key]: key === "width" || key === "height" ? Math.max(24, value) : value })}
                    />
                  ))}
                  <Measure
                    short={<Scan className="size-3" />}
                    label="corner radius"
                    value={current.radius}
                    onChange={(value) => change(current.id, { radius: Math.max(0, value) })}
                  />
                </div>
              </section>
              <section className="pb-4">
                {label("Fill")}
                <div className="space-y-3 px-3">
                  <div className="flex justify-between gap-1">
                    {colors.map((color) => (
                      <button
                        key={color.value}
                        type="button"
                        aria-label={color.name}
                        aria-pressed={current.fill === color.value}
                        onClick={() => change(current.id, { fill: color.value })}
                        className="size-5.5 rounded-md ring-1 ring-foreground/15 outline-none ring-inset focus-visible:outline-2 focus-visible:outline-ring aria-pressed:outline-2 aria-pressed:outline-offset-1 aria-pressed:outline-brand-500"
                        style={{ background: color.value }}
                      />
                    ))}
                  </div>
                  <label className="block">
                    <span className="flex justify-between text-xs text-muted-foreground">
                      <span>Opacity</span>
                      <span className="tabular-nums">{current.opacity}%</span>
                    </span>
                    <input
                      type="range"
                      min={5}
                      max={100}
                      value={current.opacity}
                      onChange={(event) => change(current.id, { opacity: Number(event.target.value) })}
                      className="mt-1 w-full accent-brand-600"
                    />
                  </label>
                </div>
              </section>
              <section className="pb-4">
                {label("Export")}
                <div className="px-3">
                  <SwankButton
                    className="w-full"
                    onClick={() =>
                      toast(`${current.label} exported`, { description: `${current.width * 2} × ${current.height * 2} PNG`, tone: "success" })
                    }
                  >
                    <Download />
                    Export at 2x
                  </SwankButton>
                </div>
              </section>
            </div>
          ) : (
            <div className="p-3">
              <h2 className="font-medium">{page}</h2>
              <p className="mt-1 text-muted-foreground">Select a layer to change its size, color and order.</p>
              <dl className="mt-4 space-y-2">
                {[
                  ["Layers", String(shapes.length)],
                  ["Open comments", String(pins.length)],
                  ["Last edit", "Just now"],
                ].map(([term, value]) => (
                  <div key={term} className="flex justify-between">
                    <dt className="text-muted-foreground">{term}</dt>
                    <dd className="tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </aside>
      </div>
      <Toaster />
    </div>
  )
}

function LayerToggle({ on, label, onClick, children }: { on?: boolean; label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "flex size-5 items-center justify-center rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-3",
        !on && "opacity-0 group-hover/layer:opacity-100"
      )}
    >
      {children}
    </button>
  )
}

function Measure({ short, label, value, onChange }: { short: React.ReactNode; label: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="flex h-8 items-center gap-2 rounded-lg bg-muted/60 px-2 focus-within:ring-2 focus-within:ring-ring">
      <span aria-hidden className="w-3 text-xs text-muted-foreground">
        {short}
      </span>
      <input
        type="number"
        aria-label={label}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full min-w-0 [appearance:textfield] bg-transparent tabular-nums outline-none [&::-webkit-inner-spin-button]:appearance-none"
      />
    </label>
  )
}

function ReplyBox({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = React.useState("")
  return (
    <form
      className="mt-3 flex gap-1.5"
      onSubmit={(event) => {
        event.preventDefault()
        if (text.trim()) onSend(text.trim())
        setText("")
      }}
    >
      <input
        autoFocus
        aria-label="Reply"
        placeholder="Write a reply"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="h-8 min-w-0 flex-1 rounded-lg bg-muted/60 px-2.5 outline-none focus:ring-2 focus:ring-ring"
      />
      <SwankButton type="submit" variant="primary" size="icon" aria-label="Send" disabled={!text.trim()}>
        <ArrowUp />
      </SwankButton>
    </form>
  )
}

/** What a layer looks like. The designs keep their own colors in both themes, like a real file. */
function Drawing({ shape, active, zoom, onText }: { shape: Shape; active: boolean; zoom: number; onText: (text: string) => void }) {
  const style = { background: shape.fill, opacity: shape.opacity / 100, borderRadius: shape.kind === "ellipse" ? "50%" : shape.radius }
  if (shape.kind === "text")
    return active && !shape.locked ? (
      <textarea
        aria-label="Text"
        value={shape.text}
        onChange={(event) => onText(event.target.value)}
        className="size-full resize-none bg-transparent text-2xl font-semibold tracking-tight outline-none"
        style={{ color: shape.fill, opacity: shape.opacity / 100 }}
      />
    ) : (
      <p className="size-full overflow-hidden text-2xl font-semibold tracking-tight" style={{ color: shape.fill, opacity: shape.opacity / 100 }}>
        {shape.text}
      </p>
    )
  if (shape.kind === "note")
    return (
      <div className="flex size-full p-3 text-sm leading-5 text-stone-900 shadow-md" style={style}>
        {active && !shape.locked ? (
          <textarea
            aria-label="Note"
            placeholder="Write a note"
            value={shape.text}
            onChange={(event) => onText(event.target.value)}
            className="size-full resize-none bg-transparent outline-none placeholder:text-stone-900/50"
          />
        ) : (
          <p className="overflow-hidden whitespace-pre-wrap">{shape.text}</p>
        )}
      </div>
    )
  if (shape.kind === "rectangle" || shape.kind === "ellipse") return <div className="size-full" style={style} />
  return (
    <>
      <span
        className={cn(
          "absolute bottom-full left-0 pb-1 text-xs whitespace-nowrap text-muted-foreground",
          active && "text-brand-600 dark:text-brand-400"
        )}
        style={{ transform: `scale(${1 / zoom})`, transformOrigin: "bottom left" }}
      >
        {shape.label}
      </span>
      <div className="size-full overflow-hidden text-stone-900 shadow-sm ring-1 ring-black/10" style={style}>
        {shape.id === "hero" || (shape.kind === "hero" && !shape.screen) ? (
          <div className="flex h-full flex-col p-6">
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 font-semibold">
                <Sprout className="size-4 text-green-800" />
                Fernly
              </span>
              <span className="ml-auto">Plants</span>
              <span>Guides</span>
              <span className="rounded-full bg-green-900 px-3 py-1.5 text-white">Get the app</span>
            </div>
            <div className="flex flex-1 items-center gap-6">
              <div className="flex-1">
                <p className="text-[34px] leading-9 font-semibold tracking-[-0.04em] text-green-950">Keep every plant alive this winter</p>
                <p className="mt-3 text-sm text-green-950/70">Fernly learns the light in your rooms and tells you when to water.</p>
              </div>
              <Plant className="h-56 w-40 shrink-0 text-green-800" />
            </div>
          </div>
        ) : null}
        {shape.screen === "guide" && (
          <div className="flex h-full flex-col p-6 text-white">
            <p className="text-2xl font-semibold tracking-tight">Guides for real homes</p>
            <div className="mt-5 grid flex-1 grid-cols-3 gap-3">
              {[
                ["Dark corners", "#a3b18a"],
                ["Small balconies", "#f59e0b"],
                ["Going away", "#7dd3fc"],
              ].map(([name, color]) => (
                <div key={name} className="flex flex-col rounded-xl bg-white/10 p-2">
                  <div className="flex min-h-0 flex-1 items-end justify-center overflow-hidden rounded-lg pt-3" style={{ background: color }}>
                    <Plant className="h-28 text-green-950" />
                  </div>
                  <p className="px-1 pt-2 text-sm font-medium">{name}</p>
                  <p className="px-1 pb-1 text-xs text-white/65">4 minute read</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {shape.screen === "week" && (
          <div className="flex h-full gap-5 p-6">
            <div className="flex w-44 flex-col">
              <p className="flex items-center gap-1.5 text-sm font-semibold">
                <Sprout className="size-4 text-green-800" />
                Fernly
              </p>
              <div className="mt-5 space-y-1 text-sm">
                {["This week", "My plants", "Rooms", "Guides"].map((name, i) => (
                  <p key={name} className={cn("rounded-xl px-3 py-2", i === 0 && "bg-stone-100 font-medium")}>
                    {name}
                  </p>
                ))}
              </div>
              <p className="mt-auto rounded-xl bg-lime-100 p-3 text-xs leading-4 text-green-950">Darker days ahead. Water a little less.</p>
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="text-xl font-semibold tracking-tight">Water this week</p>
              <p className="text-sm text-stone-500">2.4 liters over 9 plants</p>
              <div className="mt-5 flex flex-1 items-end gap-3">
                {[40, 72, 30, 88, 54, 20, 62].map((height, i) => (
                  <div key={i} className="flex h-full flex-1 flex-col justify-end gap-2 text-center text-xs text-stone-500">
                    <div className={cn("rounded-xl", i === 1 ? "bg-green-900" : "bg-lime-200")} style={{ height: `${height}%` }} />
                    {"MTWTFSS"[i]}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {shape.kind === "swatches" && (
          <div className="grid h-full grid-cols-5">
            {["#1f3d2b", "#2f6b45", "#a3b18a", "#f1f5e9", "#f59e0b"].map((color, i) => (
              <div key={color} className={cn("flex items-end p-2 font-mono text-[9px]", i < 2 && "text-white")} style={{ background: color }}>
                {color}
              </div>
            ))}
          </div>
        )}
        {shape.screen === "today" && (
          <div className="flex h-full flex-col p-4 pt-8">
            <p className="text-xs text-stone-500">Tuesday</p>
            <p className="text-xl font-semibold tracking-tight">Three to water</p>
            <div className="mt-4 space-y-2">
              {[
                ["Fern", "Kitchen", "200 ml"],
                ["Monstera", "Hall", "350 ml"],
                ["Basil", "Window", "80 ml"],
              ].map(([name, room, amount], i) => (
                <div key={name} className="flex items-center gap-2 rounded-2xl bg-stone-100 p-2">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-lime-100">
                    <Leaf className="size-4 text-green-700" />
                  </span>
                  <span className="flex-1 text-xs">
                    <b className="block font-semibold">{name}</b>
                    {room}
                  </span>
                  <span className={cn("rounded-full px-2 py-1 text-[10px] font-medium", i ? "bg-white" : "bg-green-900 text-white")}>{amount}</span>
                </div>
              ))}
            </div>
            <div className="mt-auto flex justify-around rounded-2xl bg-stone-900 p-3 text-white [&_svg]:size-4">
              <House />
              <Leaf className="opacity-50" />
              <Bell className="opacity-50" />
            </div>
          </div>
        )}
        {shape.screen === "plant" && (
          <div className="flex h-full flex-col p-4 pt-8 text-white">
            <p className="text-xl font-semibold tracking-tight">Monstera</p>
            <p className="text-xs text-white/65">In the hall, since March</p>
            <Plant className="mx-auto my-3 min-h-0 w-36 flex-1 text-lime-300" />
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                ["Light", "Medium"],
                ["Water", "In 2 days"],
              ].map(([term, value]) => (
                <div key={term} className="rounded-2xl bg-white/12 p-2.5">
                  <p className="text-white/65">{term}</p>
                  <p className="font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 rounded-2xl bg-lime-300 py-2.5 text-center text-xs font-semibold text-green-950">Mark as watered</p>
          </div>
        )}
        {shape.screen === "remind" && (
          <div className="flex h-full flex-col p-4 pt-8">
            <p className="text-xl leading-6 font-semibold tracking-tight">When should we remind you?</p>
            <div className="mt-5 grid grid-cols-7 gap-1 text-center text-[10px]">
              {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
                <span key={i} className={cn("rounded-full py-2 font-medium", [1, 4].includes(i) ? "bg-amber-400" : "bg-stone-100")}>
                  {day}
                </span>
              ))}
            </div>
            <p className="mt-6 text-center text-4xl font-semibold tracking-tight">8:30</p>
            <p className="text-center text-xs text-stone-500">in the morning</p>
            <p className="mt-auto rounded-2xl bg-green-900 py-2.5 text-center text-xs font-semibold text-white">Save</p>
          </div>
        )}
      </div>
    </>
  )
}

function Plant({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 170" fill="none" className={className}>
      <path
        d="M60 128C60 90 58 62 62 28M60 108C46 96 36 88 24 84M61 86C74 74 86 68 98 66"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M62 34C44 26 44 8 62 2c16 8 16 24 0 32ZM28 88C10 92 2 78 8 64c16 0 26 10 20 24ZM94 70c-4-18 8-28 22-24 4 14-6 28-22 24ZM59 72C40 72 32 56 40 44c16 0 24 14 19 28ZM62 56c0-16 14-24 28-18 0 14-12 24-28 18Z"
        fill="currentColor"
      />
      <path d="M36 128h48l-6 34a6 6 0 0 1-6 5H48a6 6 0 0 1-6-5l-6-34Z" fill="#f59e0b" />
    </svg>
  )
}
