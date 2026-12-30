"use client"

import * as React from "react"
import { Compass, FileText, Folder, Globe, House, Paperclip, Rocket, Share, SquarePen, Users } from "lucide-react"

import { AgentSteps, type AgentStep } from "@/components/swank/agent-steps"
import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankButton } from "@/components/swank/button"
import { ChatMessage } from "@/components/swank/chat-message"
import { ChoiceCard } from "@/components/swank/choice-card"
import { MenuSelect } from "@/components/swank/menu-select"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { ThemeToggle } from "@/components/swank/theme-toggle"

const sections: NavSection[] = [
  { items: [{ label: "New chat", icon: SquarePen }, { label: "Home", icon: House }, { label: "Projects", icon: Folder, badge: 6 }, { label: "Customers", icon: Users }] },
  { label: "Pinned", items: [{ label: "Spring release notes", icon: FileText }, { label: "Beta rollout", icon: Rocket }] },
  { label: "Chats", items: [{ label: "Plan the shared folders launch" }, { label: "Summarize support tickets" }, { label: "Rewrite the welcome email" }, { label: "Compare hosting costs" }] },
]

const firstSteps: AgentStep[] = [
  { label: "Read the feature brief", detail: "3 pages, last edited yesterday" },
  { label: "Searched customer requests", sources: ["Support inbox", "Community forum", "Sales notes"] },
  { label: "Compared two past launches" },
]
const replySteps: AgentStep[] = [
  { label: "Read your message" },
  { label: "Checked the launch plan", sources: ["Launch plan", "Team calendar"] },
  { label: "Wrote a draft" },
]
const intro = "Shared folders is the request your customers bring up most, and small teams ask for it more than anyone. I have enough for a launch plan, but the message depends on who we write for."

type Turn = { id: number; text: string; reply: string; completed: number; words: number }

const agents = ["Planner", "Writer", "Researcher"] as const

export function AgentChat() {
  const [active, setActive] = React.useState("Plan the shared folders launch")
  const [agent, setAgent] = React.useState<(typeof agents)[number]>("Planner")
  const [turns, setTurns] = React.useState<Turn[]>([])
  const [running, setRunning] = React.useState(false)
  const bottom = React.useRef<HTMLDivElement>(null)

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

  const send = (text: string) => {
    if (running) return
    const reply = `Got it. I will build the plan around “${text}” and keep it to three parts: a short announcement, a two-minute walkthrough and a follow-up to everyone who asked for it. This is a demo reply, so connect your own model to get a real one.`
    setTurns([...turns, { id: turns.length, text, reply, completed: 0, words: 0 }])
    setRunning(true)
  }

  return (
    <AppShell
      sidebar={<AppSidebar workspace={{ name: "Lantern", mark: <Compass /> }} sections={sections} active={active} onSelect={setActive} user={{ name: "Mina Okoye", detail: "mina@example.com" }} />}
      title={<Breadcrumb items={["Chats", "Plan the shared folders launch"]} />}
      actions={
        <>
          <SwankButton size="sm"><Share />Share</SwankButton>
          <ThemeToggle />
        </>
      }
    >
      <div className="mx-auto flex min-h-full max-w-2xl flex-col px-4">
        <div className="flex-1 space-y-7 py-8">
          <ChatMessage from="user">Help me plan the launch of shared folders. Who should we talk to first?</ChatMessage>
          <AgentSteps steps={firstSteps} summary="Worked for 24s" />
          <ChatMessage from="assistant" copyText={intro}><p>{intro}</p></ChatMessage>
          <ChoiceCard
            question="Who should the launch speak to first?"
            choices={[
              { value: "teams", label: "Small teams", description: "They ask for it most and can switch today." },
              { value: "admins", label: "Company admins", description: "They care about access and permissions." },
              { value: "everyone", label: "Everyone at once", description: "One announcement by email, blog and in the app." },
            ]}
            onSubmit={(choice) => send(choice.label)}
          />
          {turns.map((turn) => (
            <React.Fragment key={turn.id}>
              <ChatMessage from="user">{turn.text}</ChatMessage>
              <AgentSteps steps={replySteps} completed={turn.completed} summary="Worked for 2s" />
              {turn.words > 0 && (
                <ChatMessage from="assistant" copyText={running && turn === last ? undefined : turn.reply}>
                  <p>{turn.reply.split(" ").slice(0, turn.words).join(" ")}</p>
                </ChatMessage>
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="sticky bottom-0 bg-background pb-3">
          <PromptComposer
            placeholder={`Message ${agent}`}
            busy={running}
            onStop={() => setRunning(false)}
            onSend={send}
            tools={
              <>
                <SwankButton variant="ghost" size="icon" aria-label="Attach a file"><Paperclip /></SwankButton>
                <SwankButton variant="ghost" className="max-sm:hidden"><Globe />Search</SwankButton>
                <MenuSelect label="Agent" variant="ghost" side="top" options={agents} value={agent} onValueChange={setAgent} />
              </>
            }
          />
          <p className="pt-2 text-center text-[11px] text-muted-foreground">{agent} can make mistakes. Check important details.</p>
        </div>
        <div ref={bottom} />
      </div>
    </AppShell>
  )
}
