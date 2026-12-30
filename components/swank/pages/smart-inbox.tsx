"use client"

import * as React from "react"
import {
  ArrowLeft,
  ChartColumn,
  Check,
  CircleCheck,
  House,
  InboxIcon,
  MailOpen,
  Maximize2,
  MessageSquare,
  Minimize2,
  Paperclip,
  Phone,
  Pin,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  Users,
} from "lucide-react"

import { AvatarStack, SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Disclosure } from "@/components/swank/collapse"
import { ConversationList } from "@/components/swank/conversation-list"
import { fieldClass } from "@/components/swank/form-field"
import { IconButton } from "@/components/swank/icon-button"
import { IconRail } from "@/components/swank/icon-rail"
import { type MailFile, MailMessage } from "@/components/swank/mail-message"
import { Panel } from "@/components/swank/panel"
import { EmptyState } from "@/components/swank/empty-state"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { SummaryCard } from "@/components/swank/summary-card"
import { type SuggestedTask, TaskSuggestions } from "@/components/swank/task-suggestions"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Letter = { id: string; from: string; address: string; cc?: string[]; at: string; body: string; files?: MailFile[]; starred?: boolean }
type Status = "New" | "To answer" | "Settled"
type Thread = {
  id: string
  name: string
  role: string
  address: string
  subject: string
  tags: string[]
  when: string
  status: Status
  source: "Email" | "Chat" | "Call"
  pinned?: boolean
  unread?: boolean
  mails: Letter[]
  summary: [string, string]
  tasks: SuggestedTask[]
}
const statusTone = { New: "violet", "To answer": "blue", Settled: "gray" } as const
const sources = { Email: <MailOpen />, Chat: <MessageSquare />, Call: <Phone /> }
const me = { name: "Rosa Lindt", address: "rosa@example.com" }
const single = (
  id: string,
  name: string,
  role: string,
  subject: string,
  when: string,
  status: Status,
  source: Thread["source"],
  body: string,
  summary: string,
  task: string,
  rest: Partial<Thread> = {}
): Thread => ({
  id,
  name,
  role,
  address: `${name.split(" ")[0].toLowerCase()}@example.com`,
  subject,
  when,
  status,
  source,
  tags: [],
  summary: [summary, summary],
  tasks: [{ id: `${id}t`, title: task, due: "This week" }],
  mails: [{ id: `${id}m`, from: name, address: `${name.split(" ")[0].toLowerCase()}@example.com`, at: when, body }],
  ...rest,
})
const first: Thread[] = [
  single(
    "1",
    "Emeka Obi",
    "Night guide",
    "Can we add a tour for the meteor shower?",
    "8:52",
    "New",
    "Email",
    "Rosa, the shower peaks on a Sunday and we are closed. I would happily run one tour at midnight, and two other guides said yes as well.\n\nEmeka",
    "Emeka offers a midnight tour on the Sunday of the meteor shower. Two more guides are free.",
    "Decide on the midnight tour",
    { pinned: true, unread: true, tags: ["tours"] }
  ),
  {
    id: "2",
    name: "Greta Holm",
    role: "Instrument workshop",
    address: "greta@example.com",
    subject: "The big telescope is stuck",
    tags: ["dome", "repairs"],
    when: "8:31",
    status: "To answer",
    source: "Email",
    pinned: true,
    mails: [
      {
        id: "a",
        from: "Greta Holm",
        address: "greta@example.com",
        cc: ["Emeka Obi", "Mateo Cruz"],
        at: "Monday, 23:40",
        starred: true,
        files: [{ name: "gear-close-up.pdf", size: "840 KB" }],
        body: "Rosa,\n\nthe large telescope stopped turning halfway through the late tour. One gear in the base has lost two teeth. I have it locked in a safe position.\n\nWhere this leaves us:\n\n- The small telescope works and can cover six visitors at a time\n- A new gear takes nine days if I order before noon\n- The dome motor sounds rough too, and I would like to open it on the same day\n\nThe quote for the gear is attached.\n\nGreta",
      },
      {
        id: "b",
        from: "Mateo Cruz",
        address: "mateo@example.com",
        cc: ["Greta Holm"],
        at: "Tuesday, 7:58",
        body: "There are 64 tickets sold for this week. I can split the groups in two and put half of them in the planetarium first, but the desk needs to know today.",
      },
      {
        id: "c",
        from: "Greta Holm",
        address: "greta@example.com",
        cc: ["Mateo Cruz"],
        at: "Tuesday, 8:31",
        body: "The supplier just called. They close at 11:30 because of the holiday, so the order has to go out this morning.",
      },
    ],
    summary: [
      "A gear in the large telescope broke during Monday’s tour. A new one takes nine days, but only if the order leaves before 11:30 today. Until then Mateo can split the 64 booked visitors between the small telescope and the planetarium, once you agree.",
      "Two decisions for this morning: approve the gear before 11:30, and tell the desk to split this week’s 64 visitors into two groups.",
    ],
    tasks: [
      { id: "t1", title: "Approve the quote for the gear", due: "11:30", urgent: true },
      { id: "t2", title: "Tell the desk to split the groups", due: "Today", urgent: true },
      { id: "t3", title: "Plan a day to open the dome motor", due: "Next week" },
      { id: "t4", title: "Put a note on the ticket page" },
    ],
  },
  single(
    "3",
    "Dexter Wade",
    "School visits",
    "Class of 28, two in wheelchairs",
    "7:15",
    "To answer",
    "Chat",
    "Is the lift to the dome working again? The class comes on Thursday and I would hate to leave anyone downstairs.",
    "A class of 28 visits on Thursday. Two children use wheelchairs, so the lift to the dome has to work.",
    "Check the lift before Thursday"
  ),
  single(
    "4",
    "Petra Nowak",
    "Amateur astronomer",
    "I may have found something",
    "Yesterday",
    "New",
    "Email",
    "There is a faint smudge in my photo from Saturday that is not on any chart I own. Could someone with better charts have a look?",
    "Petra photographed a faint object on Saturday and asks for help to identify it.",
    "Compare Petra’s photo with the charts",
    { unread: true }
  ),
  single(
    "5",
    "Mateo Cruz",
    "Front desk",
    "Red flashlights are back",
    "Yesterday",
    "Settled",
    "Chat",
    "All thirty have new batteries. They are in the drawer under the till.",
    "Thirty red flashlights are ready in the drawer under the till.",
    "Count the flashlights after Friday"
  ),
  single(
    "6",
    "Anneli Roos",
    "Visitor",
    "Lost a green scarf",
    "Sunday",
    "Settled",
    "Call",
    "Left a green scarf on the roof after the late tour. We found it behind the bench and posted it.",
    "The scarf was found on the roof and is in the post.",
    "Add a hook by the roof door"
  ),
]
type Tab = "All" | Status

export function SmartInbox() {
  const [threads, setThreads] = React.useState(first)
  const [part, setPart] = React.useState("Inbox")
  const [tab, setTab] = React.useState<Tab>("All")
  const [query, setQuery] = React.useState("")
  const [open, setOpen] = React.useState("2")
  const [reading, setReading] = React.useState(false)
  const [wide, setWide] = React.useState(false)
  const [added, setAdded] = React.useState<string[]>([])
  const [version, setVersion] = React.useState(0)
  const [reply, setReply] = React.useState("")
  const box = React.useRef<HTMLTextAreaElement>(null)
  const current = threads.find((thread) => thread.id === open)!
  const list = threads.filter(
    (thread) => (tab === "All" || thread.status === tab) && `${thread.name} ${thread.subject}`.toLowerCase().includes(query.trim().toLowerCase())
  )
  const patch = (change: Partial<Thread>) => setThreads((old) => old.map((thread) => (thread.id === open ? { ...thread, ...change } : thread)))
  const show = (id: string) => {
    setOpen(id)
    setReading(true)
    setReply("")
    setThreads((old) => old.map((thread) => (thread.id === id ? { ...thread, unread: false } : thread)))
  }
  const send = () => {
    if (!reply.trim()) return
    patch({
      status: "Settled",
      when: "Just now",
      mails: [...current.mails, { id: crypto.randomUUID(), from: me.name, address: me.address, at: "Just now", body: reply.trim() }],
    })
    setReply("")
    toast("Reply sent", { tone: "success", description: "The thread is settled." })
  }
  const mine = added.filter((id) => current.tasks.some((task) => task.id === id))
  return (
    <div className="flex h-dvh overflow-hidden bg-background text-[13px] text-foreground">
      <IconRail
        className="max-sm:hidden"
        mark={<Send />}
        active={part}
        onSelect={setPart}
        items={[
          { label: "Home", icon: <House /> },
          { label: "Inbox", icon: <InboxIcon />, news: threads.some((thread) => thread.unread) },
          { label: "People", icon: <Users /> },
          { label: "Tasks", icon: <CircleCheck />, news: added.length > 0 },
          { label: "Reports", icon: <ChartColumn /> },
        ]}
      >
        <ThemeToggle />
        <SwankAvatar name={me.name} />
      </IconRail>
      {part !== "Inbox" ? (
        <main className="flex flex-1 items-center justify-center">
          <EmptyState
            icon={<InboxIcon />}
            title={`${part} goes here`}
            description="This screen shows the inbox. Put your own page behind this link."
            action={
              <SwankButton size="sm" onClick={() => setPart("Inbox")}>
                Back to the inbox
              </SwankButton>
            }
          />
        </main>
      ) : (
        <>
          <section
            aria-label="Threads"
            className={cn(
              "flex w-80 shrink-0 flex-col border-r border-border/70 max-md:w-auto max-md:flex-1",
              reading && "max-md:hidden",
              wide && "md:hidden"
            )}
          >
            <header className="space-y-3 p-4 pb-2">
              <div className="flex h-7 items-center justify-between">
                <h1 className="text-base font-semibold tracking-[-0.02em]">{part}</h1>
                <ThemeToggle className="sm:hidden" />
              </div>
              <label className={cn(fieldClass, "min-h-8")}>
                <Search aria-hidden className="size-3.5 text-muted-foreground" />
                <input
                  aria-label="Search threads"
                  placeholder="Search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent outline-none"
                />
              </label>
              <SegmentedControl
                label="Show"
                className="flex w-full *:flex-1 *:justify-center"
                options={["All", "New", "To answer", "Settled"]}
                value={tab}
                onValueChange={setTab}
              />
            </header>
            <ConversationList
              className="min-h-0 flex-1 overflow-y-auto"
              selected={open}
              onSelect={show}
              items={list.map((thread) => ({
                ...thread,
                tone: statusTone[thread.status],
                source: { label: thread.source, icon: sources[thread.source] },
              }))}
              empty="Nothing here right now"
            />
          </section>

          <main className={cn("flex min-w-0 flex-1 flex-col bg-muted/40", !reading && "max-md:hidden")}>
            <header className="flex h-13 shrink-0 items-center gap-1 border-b border-border/70 bg-background px-3">
              <IconButton small label="Back to threads" className="md:hidden" onClick={() => setReading(false)}>
                <ArrowLeft />
              </IconButton>
              <IconButton
                small
                label={wide ? "Show threads" : "Fill the window"}
                pressed={wide}
                className="max-md:hidden"
                onClick={() => setWide(!wide)}
              >
                {wide ? <Minimize2 /> : <Maximize2 />}
              </IconButton>
              <span className="ml-auto" />
              <IconButton small label={current.pinned ? "Unpin" : "Pin"} pressed={current.pinned} onClick={() => patch({ pinned: !current.pinned })}>
                <Pin />
              </IconButton>
              <SwankButton size="sm" onClick={() => patch({ status: current.status === "Settled" ? "To answer" : "Settled" })}>
                {current.status === "Settled" ? <RotateCcw /> : <Check />}
                {current.status === "Settled" ? "Open again" : "Settle"}
              </SwankButton>
            </header>
            <div className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
              <div className="mx-auto max-w-3xl space-y-3">
                <Panel>
                  <header className="p-4 sm:p-5">
                    <h2 className="text-base font-semibold tracking-[-0.02em]">{current.subject}</h2>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {current.tags.map((tag) => (
                        <Badge key={tag}>#{tag}</Badge>
                      ))}
                      <AvatarStack names={[...new Set(current.mails.map((mail) => mail.from))]} size="size-5 text-[8px]" />
                      <span className="text-xs text-muted-foreground">
                        {current.mails.length} {current.mails.length === 1 ? "message" : "messages"}
                      </span>
                    </div>
                  </header>
                  <div className="divide-y divide-border/70 border-t border-border/70">
                    {current.mails.map((mail) => (
                      <MailMessage
                        key={mail.id}
                        {...mail}
                        onStar={() =>
                          patch({ mails: current.mails.map((other) => (other.id === mail.id ? { ...other, starred: !other.starred } : other)) })
                        }
                        onReply={() => box.current?.focus()}
                      />
                    ))}
                  </div>
                </Panel>
                <Panel className="focus-within:ring-foreground/25">
                  <p className="px-4 pt-3 text-xs text-muted-foreground">
                    Reply to {current.name} as {me.name}
                  </p>
                  <textarea
                    ref={box}
                    aria-label="Reply"
                    rows={3}
                    placeholder="Write a reply"
                    value={reply}
                    onChange={(event) => setReply(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) send()
                    }}
                    className="block w-full resize-none [field-sizing:content] bg-transparent px-4 py-2 leading-6 outline-none placeholder:text-muted-foreground"
                  />
                  <div className="flex items-center gap-1.5 p-2">
                    <SwankButton
                      variant="ghost"
                      onClick={() =>
                        setReply(
                          `Hi ${current.name.split(" ")[0]},\n\nthanks for writing. ${
                            mine.length
                              ? `Already on my list: ${current.tasks
                                  .filter((task) => mine.includes(task.id))
                                  .map((task) => task.title.toLowerCase())
                                  .join(", ")}.`
                              : "You get a proper answer before this evening."
                          }\n\nRosa`
                        )
                      }
                    >
                      <Sparkles />
                      Draft for me
                    </SwankButton>
                    <IconButton label="Attach a file">
                      <Paperclip />
                    </IconButton>
                    <SwankButton variant="primary" className="ml-auto" disabled={!reply.trim()} onClick={send}>
                      Send
                    </SwankButton>
                  </div>
                </Panel>
                <div className="space-y-3 xl:hidden">
                  <SummaryCard from={`${current.mails.length} messages`}>{current.summary[version % 2]}</SummaryCard>
                  <Panel className="p-4">
                    <TaskSuggestions
                      tasks={current.tasks}
                      added={added}
                      onAdd={(ids) => setAdded([...added, ...ids])}
                      onUndo={(id) => setAdded(added.filter((other) => other !== id))}
                    />
                  </Panel>
                </div>
              </div>
            </div>
          </main>

          <aside aria-label="About this thread" className="hidden w-80 shrink-0 overflow-y-auto border-l border-border/70 xl:block">
            <div className="flex items-center gap-3 border-b border-border/70 p-4">
              <SwankAvatar name={current.name} className="size-10 text-sm" />
              <div className="min-w-0 leading-[1.125rem]">
                <h2 className="text-sm font-medium">{current.name}</h2>
                <p className="truncate text-muted-foreground">
                  {current.role}, {current.address}
                </p>
              </div>
            </div>
            <Disclosure title="At a glance" defaultOpen className="border-b border-border/70 px-4 py-2">
              <dl className="space-y-2.5 pt-1 pb-2">
                {(
                  [
                    [
                      "Status",
                      <Badge key="s" tone={statusTone[current.status]}>
                        {current.status}
                      </Badge>,
                    ],
                    ["Came in by", current.source],
                    ["Latest", current.when],
                    ["To-dos taken", mine.length],
                  ] as [string, React.ReactNode][]
                ).map(([term, value]) => (
                  <div key={term} className="flex items-center justify-between">
                    <dt className="text-muted-foreground">{term}</dt>
                    <dd className="font-medium tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
            </Disclosure>
            <div className="space-y-5 p-4">
              <SummaryCard
                from={`${current.mails.length} ${current.mails.length === 1 ? "message" : "messages"}`}
                onRefresh={() =>
                  new Promise((done) =>
                    setTimeout(() => {
                      setVersion((old) => old + 1)
                      done()
                    }, 1200)
                  )
                }
              >
                {current.summary[version % 2]}
              </SummaryCard>
              <TaskSuggestions
                tasks={current.tasks}
                added={added}
                onAdd={(ids) => setAdded([...added, ...ids])}
                onUndo={(id) => setAdded(added.filter((other) => other !== id))}
              />
            </div>
          </aside>
        </>
      )}
      <Toaster />
    </div>
  )
}
