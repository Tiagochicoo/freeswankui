"use client"

import * as React from "react"
import {
  BookOpen,
  Bot,
  ChevronRight,
  CircleAlert,
  Ellipsis,
  FileText,
  Globe,
  House,
  MessageCircleQuestionMark,
  MessagesSquare,
  PanelRightOpen,
  Plus,
  RefreshCw,
  Search,
  SearchX,
  Trash2,
  Waves,
} from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"
import { Badge, type Tone } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { Dialog } from "@/components/swank/dialog"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { Dropzone, type UploadFile } from "@/components/swank/dropzone"
import { EmptyState } from "@/components/swank/empty-state"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { SideSheet } from "@/components/swank/side-sheet"
import { StatCard, StatGroup } from "@/components/swank/stat-card"
import { TextArea } from "@/components/swank/text-area"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { TickProgress } from "@/components/swank/tick-progress"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Kind = "Files" | "Web pages" | "Answers"
type State = "Ready" | "Reading" | "Failed"
type Source = {
  id: string
  name: string
  kind: Kind
  size: string
  state: State
  when: string
  agents: string[]
  /** Answers this week that used it. */
  used: number
  /** The part agents quote most. */
  quote: string
  problem?: string
}
const source = (
  name: string,
  kind: Kind,
  size: string,
  when: string,
  agents: string[],
  used: number,
  quote: string,
  more: Partial<Source> = {}
): Source => ({ id: name, name, kind, size, when, agents, used, quote, state: "Ready", ...more })
const first: Source[] = [
  source("Autumn catalogue.pdf", "Files", "2.4 MB, 64 pages", "3 days ago", ["Finch", "Baton"], 214, "The Dune throw is woven from washed linen and comes in sand, clay and slate."),
  source("Price list.xlsx", "Files", "862 KB, 12 sheets", "5 days ago", ["Finch"], 168, "Trade customers get 12% off orders over $400."),
  source("Returns policy.docx", "Files", "94 KB, 4 pages", "Just now", ["Baton", "Nib", "Tally"], 97, "Unused items can come back within 45 days. We pay for the label.", {
    state: "Reading",
  }),
  source("Care and washing.pdf", "Files", "1.1 MB, 9 pages", "2 weeks ago", ["Baton", "Nib"], 88, "Wash linen at 30 degrees and hang it up damp."),
  source("Old warranty scan.pdf", "Files", "11 MB", "Yesterday", [], 0, "", { state: "Failed", problem: "These pages are photos, so there is no text to read." }),
  source("tidewater.example/help", "Web pages", "38 pages", "Today", ["Baton"], 302, "Orders placed before 14:00 leave the same day."),
  source("tidewater.example/care", "Web pages", "9 pages", "Today", ["Baton", "Finch"], 61, "Beeswax brings the shine back to oiled oak."),
  source("tidewater.example/stores", "Web pages", "6 pages", "2 days ago", ["Baton"], 44, "The Bergen shop is open until 20:00 on Thursdays."),
  source("Do you ship to Norway?", "Answers", "1 answer", "Dec 20", ["Baton"], 73, "Yes. It takes 3 to 5 days, and duties are already in the price."),
  source("How do I wash linen?", "Answers", "1 answer", "Dec 18", ["Baton", "Nib"], 52, "At 30 degrees with a mild soap. Skip the dryer."),
  source("Can I change my order?", "Answers", "1 answer", "Dec 11", ["Baton", "Tally"], 39, "Until it is packed, which is usually within two hours."),
]
const kinds = ["Files", "Web pages", "Answers"] as const
const icons = { Files: FileText, "Web pages": Globe, Answers: MessageCircleQuestionMark }
const tones: Record<State, Tone> = { Ready: "green", Reading: "blue", Failed: "red" }
const team = ["Baton", "Finch", "Nib", "Tally"]
const number = (value: number) => value.toLocaleString("en-US")
const readSize = (bytes: number) => (bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`)

export function KnowledgeHub() {
  const [sources, setSources] = React.useState(first)
  const [active, setActive] = React.useState("Knowledge")
  const [query, setQuery] = React.useState("")
  const [state, setState] = React.useState<"All" | State>("All")
  const [closed, setClosed] = React.useState<string[]>([])
  const [shown, setShown] = React.useState<string>()
  const [open, setOpen] = React.useState(false)
  const [adding, setAdding] = React.useState(false)
  const timers = React.useRef(new Set<ReturnType<typeof setTimeout>>())
  React.useEffect(() => {
    const all = timers.current
    return () => all.forEach(clearTimeout)
  }, [])

  const words = query.trim().toLowerCase()
  const found = sources.filter((item) => (state === "All" || item.state === state) && `${item.name} ${item.quote}`.toLowerCase().includes(words))
  const failed = sources.filter((item) => item.state === "Failed").length
  const current = sources.find((item) => item.id === shown)
  const patch = (id: string, change: Partial<Source>) => setSources((old) => old.map((item) => (item.id === id ? { ...item, ...change } : item)))
  /** Stands in for your own reader. It takes a moment, then the sources are ready, or still broken. */
  const read = (ids: string[], bad = false) => {
    const timer = setTimeout(() => {
      timers.current.delete(timer)
      setSources((old) => old.map((item) => (ids.includes(item.id) ? { ...item, state: item.problem ? "Failed" : "Ready" } : item)))
      if (bad) toast("Still no text in there", { description: "Try a version you can select text in.", tone: "error" })
      else toast(ids.length === 1 ? "The source is ready" : `${ids.length} sources are ready`, { tone: "success" })
    }, 2600)
    timers.current.add(timer)
  }
  const again = (item: Source) => {
    patch(item.id, { state: "Reading", when: "Just now" })
    read([item.id], Boolean(item.problem))
  }
  const remove = (item: Source) => {
    const before = sources
    setSources(sources.filter((other) => other !== item))
    setOpen(false)
    toast(`${item.name} is gone`, { description: "Agents stop using it right away.", action: { label: "Undo", onClick: () => setSources(before) } })
  }
  const add = (fresh: Source[]) => {
    setSources([...fresh, ...sources])
    setAdding(false)
    setState("All")
    setQuery("")
    setClosed(closed.filter((kind) => !fresh.some((item) => item.kind === kind)))
    read(fresh.map((item) => item.id))
  }
  const show = (id: string) => {
    setShown(id)
    setOpen(true)
  }

  return (
    <AppShell
      variant="inset"
      sidebar={
        <AppSidebar
          workspace={{ name: "Tidewater", mark: <Waves />, tint: "bg-teal-600" }}
          active={active}
          onSelect={setActive}
          sections={[
            {
              items: [
                { label: "Home", icon: House },
                { label: "Agents", icon: Bot, badge: team.length },
                { label: "Knowledge", icon: BookOpen },
                { label: "Conversations", icon: MessagesSquare },
              ],
            },
          ]}
          footer={
            <div className="rounded-xl bg-background p-3 text-xs shadow-xs ring-1 ring-border/70">
              <div className="mb-2 flex justify-between">
                <span className="font-medium">Space used</span>
                <span className="text-muted-foreground tabular-nums">49 of 100 MB</span>
              </div>
              <TickProgress value={49} label="Space used" className="h-3" />
            </div>
          }
          user={{ name: "Mina Okoye", detail: "Admin" }}
        />
      }
      title={<Breadcrumb items={["Tidewater", active]} />}
      actions={
        <>
          <SwankButton size="sm" variant="primary" onClick={() => setAdding(true)}>
            <Plus />
            Add source
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      {active !== "Knowledge" ? (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<BookOpen />}
            title={`${active} goes here`}
            description="This screen shows what your agents know. Put your own page behind this link."
            action={<SwankButton onClick={() => setActive("Knowledge")}>Back to knowledge</SwankButton>}
          />
        </div>
      ) : (
        <div className="mx-auto max-w-6xl p-4 sm:p-6">
          <h1 className="text-xl font-semibold tracking-[-0.02em]">Knowledge</h1>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Agents answer from these {sources.length} sources{failed ? `. ${failed} could not be read` : ""}.
          </p>
          <StatGroup className="mt-5 max-sm:grid-cols-2 max-sm:divide-x max-sm:divide-y-0 max-sm:[&>:first-child]:hidden">
            <StatCard
              label="Questions this week"
              value="1,284"
              change={8.2}
              comparison="vs. last week"
              trend={[148, 171, 190, 166, 182, 204, 223]}
              formatTrend={(value) => number(value)}
              trendLabels={["Thursday", "Friday", "Saturday", "Sunday", "Monday", "Tuesday", "Today"]}
            />
            <StatCard label="Answered from here" value="92%" change={3.1} comparison="vs. last week" />
            <StatCard label="No source found" value="41" change={-12} invert comparison="vs. last week" />
          </StatGroup>
          <div className="mt-5 mb-3 flex flex-wrap items-center justify-between gap-3">
            <SegmentedControl
              label="Status"
              options={["All", "Ready", "Reading", "Failed"]}
              value={state}
              onValueChange={setState}
              className="max-sm:flex max-sm:h-10 max-sm:w-full max-sm:*:h-9 max-sm:[&>label]:flex-1"
            />
            <label className="flex h-8 w-full items-center gap-2 rounded-lg bg-background px-2.5 text-[13px] shadow-xs ring-1 ring-border ring-inset focus-within:ring-2 focus-within:ring-ring max-sm:h-10 sm:w-64 dark:bg-input/30">
              <Search aria-hidden className="size-3.5 text-muted-foreground" />
              <input
                type="search"
                aria-label="Search sources"
                placeholder="Search names and text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground max-sm:text-base"
              />
            </label>
          </div>
          <div className="overflow-hidden rounded-2xl bg-card shadow-xs ring-1 ring-border/70">
            {found.length === 0 ? (
              <EmptyState
                className="py-16"
                icon={<SearchX />}
                title={words ? `Nothing about “${query.trim()}”` : `Nothing is ${state.toLowerCase()} right now`}
                description={words ? "Agents can’t answer this yet. Add a source that covers it." : undefined}
                action={
                  <>
                    <SwankButton
                      onClick={() => {
                        setQuery("")
                        setState("All")
                      }}
                    >
                      Show all sources
                    </SwankButton>
                    {words && (
                      <SwankButton variant="primary" onClick={() => setAdding(true)}>
                        Add source
                      </SwankButton>
                    )}
                  </>
                }
              />
            ) : (
              <table className="w-full border-separate border-spacing-0 text-left text-[13px]">
                <thead className="max-md:sr-only">
                  <tr className="text-xs text-muted-foreground *:border-b *:border-border/70">
                    {["Name", "Status", "Read by", "Used this week", ""].map((h) => (
                      <th key={h} scope="col" className={cn("h-9 px-4 font-medium whitespace-nowrap", h === "Used this week" && "text-right")}>
                        {h || <span className="sr-only">Actions</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                {kinds.map((kind) => {
                  const rows = found.filter((item) => item.kind === kind)
                  const isOpen = !closed.includes(kind)
                  const Icon = icons[kind]
                  if (!rows.length) return null
                  return (
                    <tbody key={kind} className="group/kind">
                      <tr>
                        <th
                          colSpan={5}
                          scope="rowgroup"
                          className={cn("border-border/70 bg-muted/40 p-0 font-medium", isOpen ? "border-b" : "border-b group-last/kind:border-0")}
                        >
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setClosed(isOpen ? [...closed, kind] : closed.filter((k) => k !== kind))}
                            className="flex h-9 w-full items-center gap-2 px-4 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset max-md:h-10"
                          >
                            <ChevronRight
                              aria-hidden
                              className={cn("size-3.5 text-muted-foreground transition-[rotate] motion-reduce:transition-none", isOpen && "rotate-90")}
                            />
                            {kind}
                            <span className="font-normal text-muted-foreground tabular-nums">{rows.length}</span>
                          </button>
                        </th>
                      </tr>
                      {isOpen &&
                        rows.map((item) => (
                          <tr
                            key={item.id}
                            onClick={() => show(item.id)}
                            className="cursor-pointer transition-colors *:border-b *:border-border/60 group-last/kind:last:*:border-0 hover:bg-muted/40"
                          >
                            <td className="h-14 w-full max-w-0 px-4">
                              <span className="flex items-center gap-3">
                                <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                                  <Icon className="size-4" />
                                </span>
                                <span className="min-w-0">
                                  <button
                                    type="button"
                                    className="block max-w-full truncate rounded-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                  >
                                    {item.name}
                                  </button>
                                  <span className={cn("block truncate text-xs", item.problem ? "text-red-700 dark:text-red-400" : "text-muted-foreground")}>
                                    {item.problem ?? (kind === "Answers" ? item.quote : `${item.size}, ${item.when.toLowerCase()}`)}
                                  </span>
                                </span>
                              </span>
                            </td>
                            <td className="px-4 max-md:pl-0 max-md:text-right">
                              <Badge tone={tones[item.state]} dot={item.state === "Reading" ? "live" : true}>
                                {item.state}
                              </Badge>
                            </td>
                            <td className="px-4 whitespace-nowrap max-md:hidden">
                              <span className="flex min-w-22 gap-1">
                                {item.agents.map((name) => (
                                  <AgentMark key={name} name={name} tile className="size-6 rounded-md" />
                                ))}
                                {!item.agents.length && <span className="text-muted-foreground">Nobody yet</span>}
                              </span>
                            </td>
                            <td className="px-4 text-right tabular-nums max-md:hidden">
                              {item.used ? number(item.used) : <span className="text-muted-foreground">Never</span>}
                            </td>
                            <td className="pr-3 pl-0 text-right max-md:hidden" onClick={(event) => event.stopPropagation()}>
                              <DropdownMenu
                                label={`Actions for ${item.name}`}
                                placement="bottom-end"
                                trigger={<Ellipsis />}
                                triggerProps={{ variant: "ghost", size: "icon-sm", "aria-label": `Actions for ${item.name}` }}
                                items={[
                                  { label: "Open", icon: <PanelRightOpen />, onSelect: () => show(item.id) },
                                  { label: "Read again", icon: <RefreshCw />, disabled: item.state === "Reading", onSelect: () => again(item) },
                                  "separator",
                                  { label: "Remove", icon: <Trash2 />, danger: true, onSelect: () => remove(item) },
                                ]}
                              />
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  )
                })}
              </table>
            )}
          </div>
        </div>
      )}
      <SideSheet
        open={open && Boolean(current)}
        onOpenChange={setOpen}
        title={current?.name ?? "Source"}
        description={current && `${current.size}, added ${current.when.toLowerCase()}`}
        footer={
          current && (
            <>
              <SwankButton variant="danger" className="mr-auto" onClick={() => remove(current)}>
                Remove
              </SwankButton>
              <SwankButton loading={current.state === "Reading"} onClick={() => again(current)}>
                <RefreshCw />
                {current.state === "Reading" ? "Reading" : "Read again"}
              </SwankButton>
            </>
          )
        }
      >
        {current && (
          <div className="space-y-6">
            <dl className="grid grid-cols-2 divide-x divide-border/70 rounded-xl ring-1 ring-border/70 *:p-3">
              <div>
                <dt className="text-xs text-muted-foreground">Status</dt>
                <dd className="mt-1.5">
                  <Badge tone={tones[current.state]} dot={current.state === "Reading" ? "live" : true}>
                    {current.state}
                  </Badge>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Answers this week</dt>
                <dd className="mt-1 text-lg leading-6 font-semibold tracking-[-0.02em] tabular-nums">{number(current.used)}</dd>
              </div>
            </dl>
            {current.problem && (
              <p role="alert" className="flex gap-2.5 rounded-xl bg-red-500/8 p-3 text-red-800 ring-1 ring-red-500/15 ring-inset dark:text-red-300">
                <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
                {current.problem}
              </p>
            )}
            {current.quote && (
              <section>
                <h3 className="mb-2 font-medium">Quoted most</h3>
                <blockquote className="rounded-xl bg-muted/60 p-3.5 leading-5 text-pretty">{current.quote}</blockquote>
              </section>
            )}
            <fieldset>
              <legend className="mb-1 font-medium">Who can read it</legend>
              {team.map((name) => (
                <Checkbox
                  key={name}
                  className="border-b border-border/60 py-2.5 last:border-0"
                  label={
                    <span className="flex items-center gap-2.5">
                      <AgentMark tile name={name} className="size-6 rounded-md" />
                      {name}
                    </span>
                  }
                  checked={current.agents.includes(name)}
                  onCheckedChange={(on) => patch(current.id, { agents: on ? [...current.agents, name] : current.agents.filter((n) => n !== name) })}
                />
              ))}
            </fieldset>
          </div>
        )}
      </SideSheet>
      <AddSource open={adding} onOpenChange={setAdding} onAdd={add} />
      <Toaster />
    </AppShell>
  )
}

function AddSource({ open, onOpenChange, onAdd }: { open: boolean; onOpenChange: (open: boolean) => void; onAdd: (sources: Source[]) => void }) {
  const [kind, setKind] = React.useState<Kind>("Files")
  const [files, setFiles] = React.useState<UploadFile[]>([])
  const [url, setUrl] = React.useState("")
  const [question, setQuestion] = React.useState("")
  const [answer, setAnswer] = React.useState("")
  const site = url.trim().replace(/^https?:\/\//, "").replace(/\/$/, "")
  const badSite = Boolean(site) && !/^[^\s/]+\.[^\s/.]{2,}(\/\S*)?$/.test(site)
  const ready = kind === "Files" ? files.length > 0 : kind === "Web pages" ? Boolean(site) && !badSite : Boolean(question.trim() && answer.trim())
  const save = () => {
    if (!ready) return
    const make = (name: string, size: string, quote = ""): Source => ({ ...source(name, kind, size, "Just now", ["Baton"], 0, quote), id: crypto.randomUUID(), state: "Reading" })
    onAdd(
      kind === "Files"
        ? files.map((file) => make(file.name, readSize(file.size)))
        : kind === "Web pages"
          ? [make(site, "1 page")]
          : [make(question.trim(), "1 answer", answer.trim())]
    )
    setFiles([])
    setUrl("")
    setQuestion("")
    setAnswer("")
  }
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Add a source"
      description="Baton reads it first. You choose who else can."
      footer={
        <>
          <SwankButton onClick={() => onOpenChange(false)}>Cancel</SwankButton>
          <SwankButton variant="primary" disabled={!ready} onClick={save}>
            Add source
          </SwankButton>
        </>
      }
    >
      <SegmentedControl
        label="Kind of source"
        options={[
          { value: "Files", label: "File" },
          { value: "Web pages", label: "Web page" },
          { value: "Answers", label: "Answer" },
        ]}
        value={kind}
        onValueChange={setKind}
        className="mb-4 flex w-full [&>label]:flex-1"
      />
      {kind === "Files" ? (
        <Dropzone
          accept=".pdf, .docx, .xlsx, .txt, .md"
          hint="PDF, Word, Excel or plain text"
          files={files}
          onAdd={(added) => setFiles([...files, ...added.map((file) => ({ id: crypto.randomUUID(), name: file.name, size: file.size, progress: 100 }))])}
          onRemove={(id) => setFiles(files.filter((file) => file.id !== id))}
        />
      ) : kind === "Web pages" ? (
        <TextField
          label="Address"
          type="url"
          placeholder="tidewater.example/blog"
          value={url}
          onValueChange={setUrl}
          error={badSite ? "This does not look like a web address." : undefined}
          hint="Agents read it again every night."
        />
      ) : (
        <div className="space-y-4">
          <TextField label="Question" value={question} onValueChange={setQuestion} />
          <TextArea label="Answer" value={answer} onValueChange={setAnswer} />
        </div>
      )}
    </Dialog>
  )
}
