"use client"

import * as React from "react"
import {
  Compass, FileText, Folder, Globe, House, Lightbulb, MapIcon, Paperclip, PenLine, Rocket, RotateCcw, Search, Settings, Share, SquarePen, Target, Telescope, ThumbsDown,
  ThumbsUp, Users,
} from "lucide-react"

import { AgentQuestion } from "@/components/swank/agent-question"
import { AgentSteps, type AgentStep } from "@/components/swank/agent-steps"
import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankButton } from "@/components/swank/button"
import { ChatMessage } from "@/components/swank/chat-message"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { MenuSelect } from "@/components/swank/menu-select"
import { ComposerFile, PromptComposer } from "@/components/swank/prompt-composer"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"

const launch = "Plan the shared folders launch"
const chats = [launch, "Summarize support tickets", "Rewrite the welcome email", "Compare hosting costs"]

const sections: NavSection[] = [
  { items: [{ label: "New chat", icon: SquarePen }, { label: "Home", icon: House }, { label: "Projects", icon: Folder, badge: 6 }, { label: "Customers", icon: Users }] },
  { label: "Tools", items: [{ label: "Roadmap", icon: MapIcon, tint: "bg-violet-500" }, { label: "Docs", icon: FileText, tint: "bg-blue-500" }, { label: "Releases", icon: Rocket, tint: "bg-orange-500" }, { label: "Research", icon: Lightbulb, tint: "bg-emerald-600" }] },
  { label: "Pinned", items: [{ label: "Spring release notes", icon: FileText }, { label: "Beta rollout", icon: Target }] },
  { label: "Chats", items: chats.map((label) => ({ label })) },
]

const firstSteps: AgentStep[] = [
  { label: "Read the feature brief", detail: "3 pages, last edited yesterday" },
  { label: "Searched customer requests", sources: ["Support inbox", "Community forum", "Sales notes", "App reviews", "Call notes", "Survey"] },
  { label: "Compared two past launches" },
]
const replySteps: AgentStep[] = [
  { label: "Read your message" },
  { label: "Checked the launch plan", sources: ["Launch plan", "Team calendar"] },
  { label: "Wrote a draft" },
]
const intro = "Shared folders is the request your customers bring up most, and small teams ask for it more than anyone. I have enough for a launch plan, but the message depends on who we write for."

type Turn = { id: number; text: string; files: string[]; reply: string; completed: number; words: number; stopped?: boolean }

const agents = [
  { value: "Planner", icon: <Compass />, description: "Turns goals into steps" },
  { value: "Writer", icon: <PenLine />, description: "Drafts and edits text" },
  { value: "Researcher", icon: <Telescope />, description: "Reads widely, cites sources" },
] as const
const suggestions = ["Write the opening-day email", "Summarize this week's feedback", "Find gaps in the roadmap"]

export function AgentChat() {
  const [active, setActive] = React.useState(launch)
  const [agent, setAgent] = React.useState<(typeof agents)[number]["value"]>("Planner")
  const [web, setWeb] = React.useState(true)
  const [turns, setTurns] = React.useState<Turn[]>([])
  const [running, setRunning] = React.useState(false)
  const [files, setFiles] = React.useState<string[]>([])
  const [memory, setMemory] = React.useState(true)
  const picker = React.useRef<HTMLInputElement>(null)
  const bottom = React.useRef<HTMLDivElement>(null)
  const attach = (list: Iterable<File>) => setFiles((old) => [...new Set([...old, ...[...list].map((file) => file.name)])])
  const share = async () => {
    try {
      await navigator.clipboard.writeText(location.href)
      toast("Link copied", { description: "Anyone in your team can open this chat.", tone: "success" })
    } catch {
      toast("The link was not copied", { description: "Your browser blocked it. Copy the address instead.", tone: "error" })
    }
  }

  const last = turns.at(-1)
  const progress = last ? last.completed + last.words : 0

  // Plays the demo reply one step, then one word, at a time. Replace it with your model's stream.
  React.useEffect(() => {
    if (!running || !last) return
    const working = last.completed < replySteps.length
    if (!working && last.words >= last.reply.split(" ").length) {
      setRunning(false)
      return
    }
    const timer = setTimeout(
      () =>
        setTurns((all) =>
          all.map((turn) => (turn.id !== last.id ? turn : working ? { ...turn, completed: turn.completed + 1 } : { ...turn, words: turn.words + 1 }))
        ),
      working ? 650 : 40
    )
    return () => clearTimeout(timer)
  }, [running, last])

  React.useEffect(() => {
    if (progress || running) bottom.current?.scrollIntoView({ block: "end" })
  }, [progress, running])

  const stop = () => {
    setTurns((all) => all.map((turn) => (turn.id === last?.id ? { ...turn, stopped: true } : turn)))
    setRunning(false)
  }
  const retry = (turn: Turn) => {
    if (running) return
    setTurns([...turns.filter((t) => t.id < turn.id), { ...turn, completed: 0, words: 0, stopped: false }])
    setRunning(true)
  }
  const openChat = (label: string) => {
    setActive(label)
    setFiles([])
    setTurns([])
    setRunning(false)
  }

  const send = (text: string) => {
    if (running) return
    const reply = `Got it. I will build the plan around “${text}” and keep it to three parts: a short announcement, a two-minute walkthrough and a follow-up to everyone who asked for it. This is a demo reply, so connect your own model to get a real one.`
    setFiles([])
    setTurns([...turns, { id: turns.length, text, files, reply, completed: 0, words: 0 }])
    setRunning(true)
  }

  const mark = (
    <span aria-hidden className="flex size-6 items-center justify-center rounded-lg bg-indigo-600 text-white [&_svg]:size-3.5">{agents.find((a) => a.value === agent)?.icon}</span>
  )
  const composer = (
    <PromptComposer
      placeholder={`Message ${agent}`}
      busy={running}
      onStop={stop}
      onSend={send}
      onFiles={attach}
      attachments={files.length > 0 && files.map((name) => <ComposerFile key={name} name={name} onRemove={() => setFiles(files.filter((file) => file !== name))} />)}
      tools={
        <>
          <input ref={picker} type="file" multiple hidden onChange={(event) => { attach(event.target.files ?? []); event.target.value = "" }} />
          <SwankButton variant="ghost" size="icon" aria-label="Attach a file" onClick={() => picker.current?.click()}><Paperclip /></SwankButton>
          <SwankButton variant="ghost" aria-pressed={web} onClick={() => setWeb(!web)} className="aria-pressed:bg-brand-500/10 aria-pressed:text-brand-700 max-sm:hidden dark:aria-pressed:text-brand-300"><Globe />Search</SwankButton>
        </>
      }
      trailing={<MenuSelect label="Agent" variant="ghost" side="top" align="end" options={agents} value={agent} onValueChange={setAgent} />}
    />
  )
  const empty = active !== launch && turns.length === 0

  return (
    <AppShell
      sidebar={<AppSidebar workspace={{ name: "Lantern", mark: <Compass />, tint: "bg-brand-600" }} sections={sections} active={active} onSelect={openChat} user={{ name: "Mina Okoye", detail: "mina@example.com", action: (
        <DropdownMenu label="Settings" placement="top-end" trigger={<Settings />} triggerProps={{ variant: "ghost", size: "icon-sm", "aria-label": "Settings" }} items={[
          { label: "Search the web", icon: <Globe />, checked: web, onSelect: () => setWeb(!web) },
          { label: "Remember past chats", icon: <Lightbulb />, checked: memory, onSelect: () => setMemory(!memory) },
        ]} />
      ) }} />}
      title={<Breadcrumb items={["Chats", active]} />}
      actions={
        <>
          <SwankButton size="sm" onClick={share}><Share />Share</SwankButton>
          <ThemeToggle />
        </>
      }
    >
      {empty ? (
        <div className="mx-auto flex min-h-full max-w-2xl flex-col justify-center px-4 pb-16">
          <h1 className="mb-6 text-center text-[26px] leading-8 font-medium tracking-[-0.03em]">{active === "New chat" ? "What should we work on?" : active}</h1>
          {composer}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {suggestions.map((text) => <SwankButton key={text} className="rounded-full" onClick={() => send(text)}><Search className="text-muted-foreground" />{text}</SwankButton>)}
          </div>
        </div>
      ) : (
        <div className="mx-auto flex min-h-full max-w-2xl flex-col px-4">
          <div className="flex-1 space-y-7 py-8">
            {active === launch && (
              <>
                <ChatMessage from="user">Help me plan the launch of shared folders. Who should we talk to first?</ChatMessage>
                <ChatMessage from="assistant" name="Planner" avatar={mark} copyText={intro} actions={<Feedback />}>
                  <AgentSteps steps={firstSteps} summary="Worked for 24s" />
                  <p>{intro}</p>
                </ChatMessage>
                <AgentQuestion
                  confirm
                  allowChange={false}
                  question="Who should the launch speak to first?"
                  ownPlaceholder="Someone else"
                  options={[
                    { value: "teams", label: "Small teams", detail: "They ask for it most and can switch today.", suggested: true },
                    { value: "admins", label: "Company admins", detail: "They care about access and permissions." },
                    { value: "everyone", label: "Everyone at once", detail: "One announcement by email, blog and in the app." },
                  ]}
                  onAnswer={(answer) => send(answer)}
                />
              </>
            )}
            {turns.map((turn) => {
              const live = running && turn === last
              return (
                <React.Fragment key={turn.id}>
                  <ChatMessage from="user">{turn.text}{turn.files.length > 0 && <span className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><Paperclip aria-hidden className="size-3 shrink-0" />{turn.files.join(", ")}</span>}</ChatMessage>
                  <ChatMessage from="assistant" name={agent} avatar={mark} copyText={live || turn.words === 0 ? undefined : turn.reply.split(" ").slice(0, turn.words).join(" ")} actions={!live && <Feedback onRetry={() => retry(turn)} />}>
                    <AgentSteps steps={replySteps} completed={turn.completed} stopped={turn.stopped} summary="Worked for 2s" />
                    {turn.words > 0 && <p>{turn.reply.split(" ").slice(0, turn.words).join(" ")}</p>}
                  </ChatMessage>
                </React.Fragment>
              )
            })}
          </div>
          <div className="sticky bottom-0 -mx-1 bg-background px-1 pb-3">
            <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-8 h-8 bg-linear-to-t from-background" />
            {composer}
            <p className="pt-2 text-center text-[11px] text-muted-foreground">{agent} can make mistakes. Check important details.</p>
          </div>
          <div ref={bottom} />
        </div>
      )}
      <Toaster />
    </AppShell>
  )
}

function Feedback({ onRetry }: { onRetry?: () => void }) {
  const [vote, setVote] = React.useState<"up" | "down">()
  return (
    <>
      <SwankButton variant="ghost" size="icon-sm" aria-label="Good answer" aria-pressed={vote === "up"} className="aria-pressed:text-foreground" onClick={() => setVote("up")}><ThumbsUp /></SwankButton>
      <SwankButton variant="ghost" size="icon-sm" aria-label="Bad answer" aria-pressed={vote === "down"} className="aria-pressed:text-foreground" onClick={() => setVote("down")}><ThumbsDown /></SwankButton>
      {onRetry && <SwankButton variant="ghost" size="icon-sm" aria-label="Try again" onClick={onRetry}><RotateCcw /></SwankButton>}
    </>
  )
}
