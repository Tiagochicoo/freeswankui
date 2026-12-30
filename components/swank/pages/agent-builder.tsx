"use client"

import * as React from "react"
import {
  Bot,
  CalendarDays,
  ChartPie,
  Check,
  ChevronRight,
  Circle,
  CircleDot,
  Clock,
  CloudSun,
  Croissant,
  FileText,
  Flame,
  GraduationCap,
  Inbox,
  LayoutTemplate,
  LoaderCircle,
  Maximize,
  MessageCircle,
  MessageSquare,
  Minus,
  Monitor,
  NotebookPen,
  PanelLeft,
  Paperclip,
  Plug,
  Plus,
  Printer,
  Receipt,
  ShoppingBasket,
  Square,
  Thermometer,
  Timer,
  Truck,
  Users,
  Wheat,
} from "lucide-react"

import { AgentNode } from "@/components/swank/agent-node"
import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Dialog } from "@/components/swank/dialog"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { EmptyState } from "@/components/swank/empty-state"
import { IconButton } from "@/components/swank/icon-button"
import { type CanvasView, InfiniteCanvas, zoomAt } from "@/components/swank/infinite-canvas"
import { NodeLinks } from "@/components/swank/node-links"
import { NoticeBar } from "@/components/swank/notice-bar"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { type Resource, ResourceGroup, resourceGroupHeight } from "@/components/swank/resource-group"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Switch } from "@/components/swank/switch"
import { TextArea } from "@/components/swank/text-area"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type GroupId = "schedule" | "starts" | "reports" | "memory" | "tools" | "helpers" | "skills"
type Group = {
  id: GroupId
  title: string
  side: "left" | "right"
  empty?: string
  items: Resource[]
  options: { label: string; detail?: string; icon: React.ReactNode }[]
}
type Work = { label: string; uses?: { group: GroupId; id: string }; detail: string; seconds: number; tokens: number }
type Turn = { id: string; ask: string; answer?: string; done: number; stopped?: boolean }

const cog = <Bot />
const firstGroups: Group[] = [
  {
    id: "schedule",
    title: "Runs on",
    side: "left",
    items: [
      { id: "eve", label: "Every evening", detail: "20:30", icon: <Clock /> },
      { id: "sun", label: "Sundays", detail: "16:00", icon: <Clock /> },
    ],
    options: [
      { label: "Every morning", detail: "6:00", icon: <Clock /> },
      { label: "First of the month", detail: "9:00", icon: <CalendarDays /> },
    ],
  },
  {
    id: "starts",
    title: "Also starts when",
    side: "left",
    items: [{ id: "big", label: "Big order", detail: "Over 40 pieces", icon: <ShoppingBasket /> }],
    options: [
      { label: "Oven fault", detail: "Any oven", icon: <Flame /> },
      { label: "Staff is ill", detail: "Before 5:00", icon: <Thermometer /> },
    ],
  },
  {
    id: "reports",
    title: "Reports to",
    side: "left",
    empty: "Pick a place, and every plan lands there too.",
    items: [],
    options: [
      { label: "Kitchen screen", icon: <Monitor /> },
      { label: "Night shift chat", icon: <MessageSquare /> },
      { label: "Printer", detail: "By the door", icon: <Printer /> },
    ],
  },
  {
    id: "memory",
    title: "Remembers",
    side: "left",
    items: [
      { id: "reg", label: "regulars.md", icon: <FileText /> },
      { id: "left", label: "leftovers.md", icon: <FileText /> },
    ],
    options: [
      { label: "holidays.md", icon: <FileText /> },
      { label: "suppliers.md", icon: <FileText /> },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    side: "right",
    items: [
      { id: "till", label: "Till", detail: "Sales by hour", icon: <Receipt /> },
      { id: "sky", label: "Weather", detail: "Tomorrow", icon: <CloudSun /> },
      { id: "orders", label: "Order book", detail: "Read only", icon: <NotebookPen /> },
      { id: "store", label: "Storeroom", detail: "Flour and butter", icon: <Wheat /> },
      { id: "oven", label: "Oven timer", detail: "Can set", icon: <Timer /> },
    ],
    options: [
      { label: "Van route", detail: "Read only", icon: <Truck /> },
      { label: "Staff rota", detail: "Read only", icon: <Users /> },
    ],
  },
  {
    id: "helpers",
    title: "Can ask",
    side: "right",
    items: [
      { id: "rain", label: "Rainy day helper", icon: cog },
      { id: "waste", label: "Leftover counter", icon: cog },
      { id: "tags", label: "Label writer", icon: cog },
    ],
    options: [
      { label: "Holiday helper", icon: cog },
      { label: "Price checker", icon: cog },
    ],
  },
  {
    id: "skills",
    title: "Knows how to",
    side: "right",
    items: [
      { id: "dough", label: "Time a slow dough", icon: <GraduationCap /> },
      { id: "nuts", label: "Follow allergy rules", icon: <GraduationCap /> },
    ],
    options: [{ label: "Round up to full trays", icon: <GraduationCap /> }],
  },
]
const work: Work[] = [
  {
    label: "Read its notes",
    uses: { group: "memory", id: "reg" },
    detail: "Ferry crew takes 30 rolls on Thursdays. The school is closed.",
    seconds: 2,
    tokens: 900,
  },
  {
    label: "Till, sales by hour",
    uses: { group: "tools", id: "till" },
    detail: "Rye was gone by 10:40. Eleven baguettes were left.",
    seconds: 4,
    tokens: 2100,
  },
  { label: "Weather for tomorrow", uses: { group: "tools", id: "sky" }, detail: "Dry, windy, 4 degrees at noon.", seconds: 1, tokens: 300 },
  {
    label: "Order book",
    uses: { group: "tools", id: "orders" },
    detail: "Two orders to collect: 60 buns at 7:00, one cake at 15:00.",
    seconds: 3,
    tokens: 1200,
  },
  {
    label: "Asked the leftover counter",
    uses: { group: "helpers", id: "waste" },
    detail: "Bake 9 fewer baguettes than last Thursday.",
    seconds: 6,
    tokens: 2600,
  },
  { label: "Storeroom", uses: { group: "tools", id: "store" }, detail: "Rye flour is enough for 52 loaves.", seconds: 2, tokens: 500 },
]
const plans = [
  "Tomorrow: 48 rye, 31 baguettes, 190 rolls and 60 buns for the 7:00 order. Rye goes up because it sold out twice this week, and baguettes come down by nine. Start the rye dough before 22:15.",
  "I looked again with that in mind. The numbers hold, except for the rolls: 165 is enough if the ferry crew does not come. I wrote that down for next time.",
]
const others = [
  { name: "Bake planner", on: true },
  { name: "Flour buyer", on: true },
  { name: "Allergy checker", on: false },
  { name: "Van router", on: false },
  { name: "Review reader", on: false },
  { name: "Rota helper", on: false },
]
const [side, middle] = [204, 224]
const agentTall = 214
const gap = 16

export function AgentBuilder() {
  const [active, setActive] = React.useState("Bake planner")
  const [groups, setGroups] = React.useState(firstGroups)
  const [closed, setClosed] = React.useState<string[]>([])
  const [turns, setTurns] = React.useState<Turn[]>([{ id: "first", ask: "Plan tomorrow’s bake", done: 3 }])
  const [notice, setNotice] = React.useState(true)
  const [on, setOn] = React.useState(true)
  const [changed, setChanged] = React.useState(false)
  const [chat, setChat] = React.useState(true)
  const [editing, setEditing] = React.useState(false)
  const [agent, setAgent] = React.useState({
    name: "Bake planner",
    about: "Decides every evening how much of each bread to bake, so little is left over and nobody goes home without.",
  })
  const [draft, setDraft] = React.useState(agent)
  const [view, setView] = React.useState<CanvasView>({ x: 20, y: 80, zoom: 1 })
  const [size, setSize] = React.useState({ width: 720, height: 700 })
  const stage = React.useRef<HTMLDivElement>(null)
  const log = React.useRef<HTMLDivElement>(null)

  const turn = turns.at(-1)!
  const running = !turn.answer && !turn.stopped
  const now = running ? work[turn.done] : undefined

  React.useEffect(() => {
    if (!running) return
    const timer = setTimeout(
      () =>
        setTurns((old) =>
          old.map((entry) =>
            entry.id !== turn.id
              ? entry
              : entry.done < work.length
                ? { ...entry, done: entry.done + 1 }
                : { ...entry, answer: plans[Math.min(old.length - 1, 1)] }
          )
        ),
      1700
    )
    return () => clearTimeout(timer)
  }, [running, turn.id, turn.done])
  React.useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight })
  }, [turns])

  const place = (where: Group["side"]) => {
    let y = 0
    const list = groups
      .filter((group) => group.side === where)
      .map((group) => {
        const height = resourceGroupHeight(group.items.length, !closed.includes(group.id))
        const spot = { group, x: where === "left" ? 0 : side + middle + 112, y, height }
        y += height + gap
        return spot
      })
    return { list, height: y - gap }
  }
  const [left, right] = [place("left"), place("right")]
  const tall = Math.max(left.height, right.height, agentTall)
  const spots = [
    ...left.list.map((spot) => ({ ...spot, y: spot.y + (tall - left.height) / 2 })),
    ...right.list.map((spot) => ({ ...spot, y: spot.y + (tall - right.height) / 2 })),
  ]
  const total = side * 2 + middle + 112
  const middleY = (tall - agentTall) / 2

  const fit = () => {
    const [width, height] = [stage.current?.clientWidth ?? 0, stage.current?.clientHeight ?? 0]
    if (!width) return
    const zoom = Math.min(1, Math.max(width < 500 ? 0.8 : 0.5, Math.min((width - 40) / total, (height - 130) / tall)))
    // On a phone the agent itself matters most.
    const x = width < 500 ? width / 2 - (side + 56 + middle / 2) * zoom : (width - total * zoom) / 2
    setView({ x, y: 64 + Math.max(0, (height - 130 - tall * zoom) / 2), zoom })
  }
  const latest = React.useRef(fit)
  latest.current = fit
  React.useEffect(() => {
    const observer = new ResizeObserver(() => {
      if (!stage.current?.clientWidth) return
      setSize({ width: stage.current.clientWidth, height: stage.current.clientHeight })
      latest.current()
    })
    observer.observe(stage.current!)
    return () => observer.disconnect()
  }, [])

  const touched = (id: GroupId) => running && work.slice(0, turn.done + 1).some((entry) => entry.uses?.group === id)
  const stateOf = (group: Group, item: Resource): Resource => {
    const at = work.findIndex((entry) => entry.uses?.group === group.id && entry.uses.id === item.id)
    if (!running || !["tools", "helpers", "memory"].includes(group.id)) return item
    return { ...item, state: at < 0 || at > turn.done ? "unused" : at === turn.done ? "running" : "done" }
  }
  const change = (id: GroupId, items: (old: Resource[]) => Resource[]) => {
    setGroups((old) => old.map((group) => (group.id === id ? { ...group, items: items(group.items) } : group)))
    setChanged(true)
  }
  const ask = (text: string) => {
    setTurns([...turns.map((entry) => (entry.answer ? entry : { ...entry, stopped: true })), { id: crypto.randomUUID(), ask: text, done: 0 }])
    setChat(true)
  }
  const stop = () => setTurns(turns.map((entry) => (entry.id === turn.id ? { ...entry, stopped: true } : entry)))
  const spent = (upTo: number) =>
    work
      .slice(0, upTo)
      .reduce((sum, entry) => ({ seconds: sum.seconds + entry.seconds, tokens: sum.tokens + entry.tokens }), { seconds: 0, tokens: 0 })
  const composer = (
    <PromptComposer
      placeholder="Ask for a change, or something else"
      rows={2}
      busy={running}
      onStop={stop}
      onSend={ask}
      tools={
        <DropdownMenu
          label="Add"
          trigger={<Plus />}
          triggerProps={{ variant: "ghost", size: "icon-sm", "aria-label": "Add" }}
          placement="top-start"
          items={[
            { label: "Today’s leftovers", icon: <Croissant />, onSelect: () => toast("Leftovers go with your next message") },
            { label: "A file", icon: <Paperclip />, onSelect: () => toast("Connect your storage to add files") },
          ]}
        />
      }
    />
  )

  const card = (
                  <AgentNode
                    icon={<Croissant />}
                    name={agent.name}
                    handle="Yours since October"
                    running={running}
                    status={now ? `Step ${turn.done + 1} of ${work.length}` : running ? "Writing the plan" : on ? "Waiting for 20:30" : "Off"}
                    description={agent.about}
                    stats={[
                      { label: "Runs", value: String(95 + turns.length) },
                      { label: "Takes", value: "19 s" },
                      { label: "Left over", value: "4%" },
                    ]}
                    onEdit={() => {
                      setDraft(agent)
                      setEditing(true)
                    }}
                  />
  )
  const resources = (group: Group, roomy = false) => (
                    <ResourceGroup
                      roomy={roomy}
                      title={group.title}
                      empty={group.empty}
                      inUse={touched(group.id)}
                      open={!closed.includes(group.id)}
                      onOpenChange={(open) => setClosed(open ? closed.filter((id) => id !== group.id) : [...closed, group.id])}
                      items={group.items.map((item) => stateOf(group, item))}
                      onRemove={(id) => change(group.id, (old) => old.filter((item) => item.id !== id))}
                      options={group.options.map((option) => ({
                        label: option.label,
                        icon: option.icon,
                        disabled: group.items.some((item) => item.id === option.label),
                        onSelect: () => change(group.id, (old) => [...old, { id: option.label, ...option }]),
                      }))}
                    />
  )

  const sections: NavSection[] = [
    {
      items: [
        { label: "Ask", icon: MessageCircle },
        { label: "To approve", icon: Inbox, badge: 2 },
        { label: "Ready-made agents", icon: LayoutTemplate },
        { label: "Connected things", icon: Plug },
      ],
    },
    { label: "Agents", items: others.map((entry) => ({ label: entry.name, icon: entry.on ? CircleDot : Circle })) },
  ]
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Ovenlight", mark: <Croissant />, tint: "bg-amber-600" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Britt Nyholm", detail: "Head baker" }}
        />
      }
      title={<Breadcrumb items={["Agents", agent.name]} />}
      actions={
        <>
          <SwankButton size="sm" className="lg:hidden" onClick={() => setChat(!chat)}>
            {chat ? "Setup" : "Conversation"}
          </SwankButton>
          <Switch
            label="On"
            checked={on}
            onCheckedChange={(next) => {
              setOn(next)
              toast(next ? `${agent.name} is on` : `${agent.name} is off`, {
                description: next ? "Next run tonight at 20:30." : "It only runs when you ask.",
              })
            }}
            className="max-sm:hidden"
          />
          <SwankButton
            size="sm"
            variant="primary"
            disabled={!changed}
            onClick={() => {
              setChanged(false)
              toast("Changes are in use", { description: "The next run works with them.", tone: "success" })
            }}
          >
            {changed ? "Save changes" : "Saved"}
          </SwankButton>
          <ThemeToggle className="max-sm:hidden" />
        </>
      }
    >
      {active !== "Bake planner" && (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<Croissant />}
            title={`${active} goes here`}
            description="This screen shows one agent. Put your own page behind this link."
            action={<SwankButton onClick={() => setActive("Bake planner")}>Back to the bake planner</SwankButton>}
          />
        </div>
      )}
      <div className={cn("flex h-full min-h-0", active !== "Bake planner" && "hidden")}>
        <section aria-label="Conversation" className={cn("flex w-full shrink-0 flex-col lg:w-[25rem] xl:w-[27rem]", !chat && "hidden")}>
          <div ref={log} className="min-h-0 flex-1 space-y-6 overflow-y-auto px-4 pt-4 pb-6">
            {turns.map((entry) => {
              const live = entry.id === turn.id && running
              const cost = spent(entry.done)
              return (
                <article key={entry.id} className="space-y-4 text-sm">
                  <div className="flex items-center gap-2 rounded-2xl bg-card px-4 py-3 shadow-xs ring-1 ring-border/70">
                    <p className="min-w-0 flex-1 leading-6">
                      <span
                        className={cn(
                          "-mt-0.5 mr-1.5 inline-flex align-middle h-6 items-center gap-1 rounded-md px-1.5 text-[13px] font-medium",
                          tones.blue.soft
                        )}
                      >
                        <Croissant aria-hidden className="size-3.5" />
                        {agent.name}
                      </span>
                      {entry.ask}
                    </p>
                    {live && (
                      <IconButton label="Stop" small variant="primary" onClick={stop}>
                        <Square className="fill-current" />
                      </IconButton>
                    )}
                  </div>
                  <p className="leading-6">
                    {entry.id === "first"
                      ? "I’ll start from what was left over today, then check who is coming tomorrow."
                      : "Let me check that against tonight’s plan."}
                  </p>
                  <ol className="relative space-y-1">
                    {work.slice(0, Math.min(work.length, entry.done + (live ? 1 : 0))).map((item, i) => (
                      <li key={item.label}>
                        <details className="group">
                          <summary className="flex h-8 cursor-pointer list-none items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                            {i < entry.done ? (
                              <Check aria-label="Done" className="size-4 text-muted-foreground" />
                            ) : (
                              <LoaderCircle
                                aria-label="Working"
                                className="size-4 animate-spin text-brand-600 motion-reduce:animate-none dark:text-brand-400"
                              />
                            )}
                            <span>{item.label}</span>
                            <ChevronRight
                              aria-hidden
                              className="size-3.5 text-muted-foreground/60 transition-[rotate] group-open:rotate-90 motion-reduce:transition-none"
                            />
                          </summary>
                          <p className="ml-7 pb-2 text-[13px] leading-5 text-muted-foreground">{i < entry.done ? item.detail : "Still looking."}</p>
                        </details>
                      </li>
                    ))}
                  </ol>
                  {entry.answer && <p className="leading-6">{entry.answer}</p>}
                  <p role="status" className="text-[13px] text-muted-foreground tabular-nums">
                    {live ? (
                      <ShimmerText>{entry.done < work.length ? "Working" : "Writing the plan"}</ShimmerText>
                    ) : (
                      <span className="font-medium text-foreground">{entry.stopped ? "Stopped" : "Done"}</span>
                    )}
                    <span className="ml-2.5">
                      {cost.seconds} s, {(cost.tokens / 1000).toFixed(1)}k tokens
                    </span>
                  </p>
                </article>
              )
            })}
          </div>
          <div className="px-3 pb-3">
            <NoticeBar
              open={notice}
              icon={<ChartPie />}
              action={{ label: "See where", onClick: () => toast("Most went to the review reader") }}
              onClose={() => setNotice(false)}
              attachTo={composer}
            >
              Four fifths of this month’s tokens are gone.
            </NoticeBar>
          </div>
        </section>
        <section aria-label="How it is set up" className={cn("min-w-0 flex-1 p-2 lg:pl-0", chat && "max-lg:hidden", !chat && "lg:pl-2")}>
          <div className="h-full space-y-3 overflow-y-auto overscroll-contain px-2 pt-2 pb-8 md:hidden">
            {card}
            {groups.map((group) => (
              <React.Fragment key={group.id}>{resources(group, true)}</React.Fragment>
            ))}
          </div>
          <div ref={stage} className="relative size-full overflow-hidden rounded-2xl max-md:hidden bg-muted/35 ring-1 ring-border/70">
            <InfiniteCanvas
              label="Setup"
              className="size-full"
              items={[]}
              renderItem={() => null}
              onItemChange={() => {}}
              onSelect={() => {}}
              view={view}
              onViewChange={setView}
            >
              <NodeLinks
                zoom={view.zoom}
                nodes={[
                  { id: "agent", label: agent.name, x: side + 56, y: middleY, width: middle, height: agentTall },
                  ...spots.map((spot) => ({
                    id: spot.group.id,
                    label: spot.group.title,
                    x: spot.x,
                    y: spot.y,
                    width: side,
                    height: spot.height,
                    inputs: spot.group.side === "right" ? [{ id: "in", at: 19 }] : [],
                    outputs: spot.group.side === "left" ? [{ id: "out", at: 19 }] : [],
                  })),
                ]}
                links={spots.map(({ group }) => ({
                  id: group.id,
                  from: group.side === "left" ? group.id : "agent",
                  to: group.side === "left" ? "agent" : group.id,
                  dashed: touched(group.id),
                  tone: touched(group.id) ? "blue" : "gray",
                  live: now?.uses?.group === group.id,
                }))}
              >
                <div className="pointer-events-auto absolute" style={{ left: side + 56, top: middleY, width: middle }}>
                  {card}
                </div>
                {spots.map(({ group, x, y }) => (
                  <div
                    key={group.id}
                    className="pointer-events-auto absolute transition-[top] duration-200 motion-reduce:transition-none"
                    style={{ left: x, top: y, width: side }}
                  >
                    {resources(group)}
                  </div>
                ))}
              </NodeLinks>
            </InfiniteCanvas>
            <div className="absolute top-3 left-3 flex items-center gap-2.5">
              <IconButton
                label={chat ? "Hide the conversation" : "Show the conversation"}
                variant="outline"
                pressed={!chat}
                onClick={() => setChat(!chat)}
              >
                <PanelLeft />
              </IconButton>
              <span className="text-[13px] font-medium">Setup</span>
              <span className="text-[13px] text-muted-foreground">{changed ? "Not saved yet" : "Nothing to save"}</span>
            </div>
            <p className="absolute bottom-3 left-3 flex h-8 items-center gap-2 rounded-xl bg-popover px-3 text-xs text-muted-foreground shadow-sm ring-1 ring-border">
              <span aria-hidden className="h-2.5 w-4 rounded-[3px] border border-dashed border-brand-500" />
              Used in this run
            </p>
            <div className="absolute right-3 bottom-3 flex items-center rounded-xl bg-popover p-1 shadow-md ring-1 ring-border">
              <IconButton
                small
                label="Zoom out"
                onClick={() => setView(zoomAt(view, Math.max(0.3, view.zoom - 0.1), size.width / 2, size.height / 2))}
              >
                <Minus />
              </IconButton>
              <span className="w-11 text-center text-xs font-medium tabular-nums">{Math.round(view.zoom * 100)}%</span>
              <IconButton small label="Zoom in" onClick={() => setView(zoomAt(view, Math.min(2, view.zoom + 0.1), size.width / 2, size.height / 2))}>
                <Plus />
              </IconButton>
              <IconButton small label="Fit everything" onClick={fit}>
                <Maximize />
              </IconButton>
            </div>
          </div>
        </section>
      </div>
      <Toaster />
      <Dialog
        open={editing}
        onOpenChange={setEditing}
        title="Edit this agent"
        footer={
          <>
            <SwankButton onClick={() => setEditing(false)}>Cancel</SwankButton>
            <SwankButton
              variant="primary"
              disabled={!draft.name.trim()}
              onClick={() => {
                setAgent(draft)
                setChanged(true)
                setEditing(false)
              }}
            >
              Keep it
            </SwankButton>
          </>
        }
      >
        <div className="space-y-4">
          <TextField label="Name" value={draft.name} onValueChange={(name) => setDraft({ ...draft, name })} />
          <TextArea label="What it is for" rows={4} value={draft.about} onValueChange={(about) => setDraft({ ...draft, about })} />
        </div>
      </Dialog>
    </AppShell>
  )
}
