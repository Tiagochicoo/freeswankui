"use client"

import * as React from "react"
import {
  BookOpen,
  Bot,
  ChevronRight,
  Ellipsis,
  FileText,
  Globe,
  House,
  MessageCircleQuestionMark,
  MessagesSquare,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Waves,
} from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"
import { SwankButton } from "@/components/swank/button"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { Badge } from "@/components/swank/badge"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { TickProgress } from "@/components/swank/tick-progress"
import { cn } from "@/lib/utils"

type Source = {
  name: string
  kind: "Files" | "Web pages" | "Answers"
  size: string
  pages: number
  state: "Ready" | "Reading" | "Failed"
  when: string
  agents: string[]
}
const first: Source[] = [
  { name: "Autumn catalogue.pdf", kind: "Files", size: "2.4 MB", pages: 64, state: "Ready", when: "3 days ago", agents: ["Finch", "Baton"] },
  { name: "Price list.xlsx", kind: "Files", size: "862 KB", pages: 12, state: "Ready", when: "5 days ago", agents: ["Finch"] },
  { name: "Returns policy.docx", kind: "Files", size: "94 KB", pages: 4, state: "Reading", when: "Just now", agents: ["Baton", "Nib", "Tally"] },
  { name: "Old warranty scan.pdf", kind: "Files", size: "11 MB", pages: 0, state: "Failed", when: "Yesterday", agents: [] },
  { name: "tidewater.example/help", kind: "Web pages", size: "38 pages", pages: 38, state: "Ready", when: "Today", agents: ["Baton"] },
  { name: "tidewater.example/care", kind: "Web pages", size: "9 pages", pages: 9, state: "Ready", when: "Today", agents: ["Baton", "Finch"] },
  { name: "Do you ship to Norway?", kind: "Answers", size: "1 answer", pages: 1, state: "Ready", when: "Dec 20", agents: ["Baton"] },
  { name: "How do I wash linen?", kind: "Answers", size: "1 answer", pages: 1, state: "Ready", when: "Dec 18", agents: ["Baton", "Nib"] },
]
const tone = { Ready: "green", Reading: "blue", Failed: "red" } as const

export function KnowledgeHub() {
  const [sources, setSources] = React.useState(first)
  const [query, setQuery] = React.useState("")
  const [closed, setClosed] = React.useState<string[]>([])
  const found = sources.filter((source) => source.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <AppShell
      variant="inset"
      sidebar={
        <AppSidebar
          workspace={{ name: "Tidewater", mark: <Waves />, tint: "bg-teal-600" }}
          active="Knowledge"
          sections={[
            {
              items: [
                { label: "Home", icon: House },
                { label: "Agents", icon: Bot, badge: 4 },
                { label: "Knowledge", icon: BookOpen },
                { label: "Conversations", icon: MessagesSquare },
              ],
            },
          ]}
          footer={
            <div className="rounded-xl bg-background p-3 text-xs shadow-xs ring-1 ring-border/70">
              <div className="mb-2 flex justify-between">
                <span className="font-medium">Space used</span>
                <span className="text-muted-foreground tabular-nums">49%</span>
              </div>
              <TickProgress value={49} label="Space used" className="h-3" />
            </div>
          }
          user={{ name: "Mina Okoye", detail: "Admin" }}
        />
      }
      title={<Breadcrumb items={["Tidewater", "Knowledge"]} />}
      actions={
        <>
          <SwankButton
            size="sm"
            variant="primary"
            onClick={() =>
              setSources([
                { name: `New note ${sources.length}.txt`, kind: "Files", size: "2 KB", pages: 1, state: "Reading", when: "Just now", agents: [] },
                ...sources,
              ])
            }
          >
            <Plus />
            Add source
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      <div className="p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold tracking-[-0.02em]">Knowledge</h1>
            <p className="text-[13px] text-muted-foreground">Agents answer from these {sources.length} sources.</p>
          </div>
          <label className="flex h-8 w-56 items-center gap-2 rounded-lg px-2.5 text-[13px] ring-1 ring-border focus-within:ring-2 focus-within:ring-ring">
            <Search aria-hidden className="size-3.5 text-muted-foreground" />
            <input
              aria-label="Search sources"
              placeholder="Search sources"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
            />
          </label>
        </div>
        <div className="relative overflow-x-auto rounded-2xl bg-card shadow-xs ring-1 ring-border/70">
          <table className="w-full min-w-[640px] text-left text-[13px]">
            <thead>
              <tr className="border-b border-border/70 text-xs text-muted-foreground">
                {["Name", "Added", "Status", "Size", "Read by", ""].map((h) => (
                  <th key={h} scope="col" className="h-9 px-4 font-medium">
                    {h || <span className="sr-only">Actions</span>}
                  </th>
                ))}
              </tr>
            </thead>
            {(["Files", "Web pages", "Answers"] as const).map((kind) => {
              const rows = found.filter((source) => source.kind === kind)
              const open = !closed.includes(kind)
              return (
                <tbody key={kind}>
                  <tr className="border-b border-border/70 bg-muted/40">
                    <th colSpan={6} scope="rowgroup" className="p-0 font-medium">
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setClosed(open ? [...closed, kind] : closed.filter((k) => k !== kind))}
                        className="flex h-8 w-full items-center gap-2 px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                      >
                        <ChevronRight aria-hidden className={cn("size-3.5 text-muted-foreground transition-[rotate]", open && "rotate-90")} />
                        {kind}
                        <span className="font-normal text-muted-foreground">{rows.length}</span>
                      </button>
                    </th>
                  </tr>
                  {open &&
                    rows.map((source) => (
                      <tr key={source.name} className="border-b border-border/70 last:border-0 hover:bg-muted/40">
                        <td className="h-11 px-4 font-medium">
                          <span className="flex items-center gap-2.5">
                            {kind === "Files" ? (
                              <FileText className="size-4 text-muted-foreground" />
                            ) : kind === "Web pages" ? (
                              <Globe className="size-4 text-muted-foreground" />
                            ) : (
                              <MessageCircleQuestionMark className="size-4 text-muted-foreground" />
                            )}
                            {source.name}
                          </span>
                        </td>
                        <td className="px-4 text-muted-foreground">{source.when}</td>
                        <td className="px-4">
                          <Badge appearance="outline" tone={tone[source.state]}>
                            {source.state}
                          </Badge>
                        </td>
                        <td className="px-4 text-muted-foreground tabular-nums">{source.size}</td>
                        <td className="px-4">
                          <span className="flex gap-1">
                            {source.agents.map((name) => (
                              <AgentMark key={name} name={name} tile className="size-6 rounded-md" />
                            ))}
                            {source.agents.length === 0 && <span className="text-muted-foreground">Nobody yet</span>}
                          </span>
                        </td>
                        <td className="px-2 text-right">
                          <DropdownMenu
                            label={`Actions for ${source.name}`}
                            placement="bottom-end"
                            trigger={<Ellipsis />}
                            triggerProps={{ variant: "ghost", size: "icon-sm", "aria-label": `Actions for ${source.name}` }}
                            items={[
                              {
                                label: "Read again",
                                icon: <RefreshCw />,
                                onSelect: () => setSources(sources.map((s) => (s === source ? { ...s, state: "Reading" } : s))),
                              },
                              "separator",
                              { label: "Remove", icon: <Trash2 />, danger: true, onSelect: () => setSources(sources.filter((s) => s !== source)) },
                            ]}
                          />
                        </td>
                      </tr>
                    ))}
                </tbody>
              )
            })}
          </table>
        </div>
      </div>
    </AppShell>
  )
}
