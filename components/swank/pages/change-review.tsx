"use client"

import * as React from "react"
import { Check, ChevronDown, Cpu, FileCode, GitMerge, GitPullRequest, Inbox, Plus, Tag } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb, type NavSection } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { Badge, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { Dialog } from "@/components/swank/dialog"

import { EmptyState } from "@/components/swank/empty-state"
import { IconButton } from "@/components/swank/icon-button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { TextArea } from "@/components/swank/text-area"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { UnderlineTabs } from "@/components/swank/underline-tabs"
import { cn } from "@/lib/utils"

type LineKind = "same" | "add" | "cut" | "gap"
type CodeLine = { kind: LineKind; text: string; old?: number; now?: number }
type ChangedFile = { path: string; lines: CodeLine[] }
type Remark = { id: string; path: string; line: number; author: string; time: string; body: string; solved?: boolean }

/** Turns "+", "-" and " " lines into numbered ones. "@12" jumps to line 12. */
function read(path: string, start: number, text: string): ChangedFile {
  let [old, now] = [start, start]
  const lines = text.split("\n").map((row): CodeLine => {
    const rest = row.slice(1)
    if (row[0] === "@") {
      const shift = now - old
      old = Number(rest)
      now = old + shift
      return { kind: "gap", text: `Line ${rest}` }
    }
    if (row[0] === "+") return { kind: "add", text: rest, now: now++ }
    if (row[0] === "-") return { kind: "cut", text: rest, old: old++ }
    return { kind: "same", text: rest, old: old++, now: now++ }
  })
  return { path, lines }
}
const changed: ChangedFile[] = [
  read(
    "src/tide/next-high.ts",
    8,
    ` import { stations } from "./stations"
 
-export function nextHigh(id: string, now: Date) {
-  const list = stations[id].highs
-  return list.find((time) => time > now)
+export function nextHigh(id: string, now = new Date()) {
+  const station = stations[id]
+  if (!station) return undefined
+
+  // Tables are sorted, so the first later time is the next one.
+  return station.highs.find((time) => time > now)
 }
@41
 export function hoursUntil(time: Date, now: Date) {
-  return Math.round((time - now) / 3600000)
+  const minutes = (time.getTime() - now.getTime()) / 60_000
+  return Math.round(minutes / 6) / 10
 }`
  ),
  read(
    "src/face/hand.ts",
    21,
    `   const turn = (hours / 12.4) * 360
 
-  hand.rotate(turn)
+  // A tide day is longer than a clock day, so the hand drifts.
+  hand.rotate(turn % 360, { ease: "slow" })
   return hand`
  ),
  read(
    "test/next-high.test.ts",
    1,
    `+import { nextHigh } from "../src/tide/next-high"
+
+test("skips a tide that has just passed", () => {
+  const now = new Date("2026-12-30T06:01:00Z")
+  expect(nextHigh("pier", now)?.getUTCHours()).toBe(18)
+})
+
+test("knows nothing about a missing station", () => {
+  expect(nextHigh("moon")).toBeUndefined()
+})`
  ),
  read(
    "CHANGES.md",
    1,
    ` # Tide clock
 
+- The hand no longer jumps at midnight.
 - Added two stations on the east coast.`
  ),
]
const firstRemarks: Remark[] = [
  {
    id: "r1",
    path: "src/tide/next-high.ts",
    line: 12,
    author: "Idris Kaplan",
    time: "40 min ago",
    body: "Should this warn? A clock with a wrong station would just show nothing.",
  },
  {
    id: "r2",
    path: "src/tide/next-high.ts",
    line: 12,
    author: "Romy Keller",
    time: "31 min ago",
    body: "The screen already says “No tide data” when it gets nothing back.",
  },
]
const paint: [RegExp, string][] = [
  [/^\/\/.*/, "text-muted-foreground italic"],
  [/^"[^"]*"/, "text-emerald-700 dark:text-emerald-400"],
  [/^(import|from|export|function|const|return|if|undefined|new)\b/, "text-violet-700 dark:text-violet-400"],
  [/^\d[\d_.]*/, "text-amber-700 dark:text-amber-400"],
]
function Code({ text }: { text: string }) {
  const parts: React.ReactNode[] = []
  let rest = text
  while (rest) {
    const hit = paint.map(([rule, color]) => ({ found: rest.match(rule)?.[0], color })).find((entry) => entry.found)
    const plain = hit ? "" : (rest.match(/^(\w+|\W)/)?.[0] ?? rest)
    parts.push(
      hit ? (
        <span key={parts.length} className={hit.color}>
          {hit.found}
        </span>
      ) : (
        plain
      )
    )
    rest = rest.slice((hit?.found ?? plain).length)
  }
  return parts
}
const tally = (file: ChangedFile, kind: LineKind) => file.lines.filter((line) => line.kind === kind).length

export function ChangeReview() {
  const [active, setActive] = React.useState("For you")
  const [tab, setTab] = React.useState("Files")
  const [seen, setSeen] = React.useState<string[]>(["CHANGES.md"])
  const [remarks, setRemarks] = React.useState(firstRemarks)
  const [writing, setWriting] = React.useState<{ path: string; line: number }>()
  const [text, setText] = React.useState("")
  const [reply, setReply] = React.useState("")
  const [verdict, setVerdict] = React.useState<"approved" | "changes">()
  const [finishing, setFinishing] = React.useState(false)
  const [note, setNote] = React.useState("")
  const [choice, setChoice] = React.useState("Approve")
  const [merged, setMerged] = React.useState(false)
  const sum = (kind: LineKind) => changed.reduce((total, file) => total + tally(file, kind), 0)
  const threads = [...new Set(remarks.filter((entry) => !entry.solved).map((entry) => `${entry.path}:${entry.line}`))]

  const say = (path: string, line: number, body: string) =>
    setRemarks([...remarks, { id: crypto.randomUUID(), path, line, author: "Mina Okoye", time: "Just now", body }])
  const jump = (path: string) => {
    setTab("Files")
    setSeen((old) => old.filter((entry) => entry !== path))
    requestAnimationFrame(() => document.getElementById(`file-${path}`)?.scrollIntoView({ block: "start" }))
  }
  const thread = (path: string, line: number) => {
    const list = remarks.filter((entry) => entry.path === path && entry.line === line)
    const open = writing?.path === path && writing.line === line
    if (!list.length && !open) return null
    const solved = list.length > 0 && list.every((entry) => entry.solved)
    return (
      <tr>
        <td colSpan={3} className="border-y border-border/60 bg-muted/30 p-3 font-sans">
          <div className="sticky left-3 max-w-[min(36rem,calc(100vw-4.5rem))] rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
            {solved ? (
              <button
                type="button"
                onClick={() => setRemarks(remarks.map((entry) => (list.includes(entry) ? { ...entry, solved: false } : entry)))}
                className="flex w-full items-center gap-2 rounded-2xl px-3.5 py-2.5 text-left text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Check className={cn("size-4", tones.green.text)} />
                Settled, {list.length} {list.length === 1 ? "comment" : "comments"}
                <span className="ml-auto">Open again</span>
              </button>
            ) : (
              <>
                {list.map((entry) => (
                  <div key={entry.id} className="flex gap-2.5 px-3.5 pt-3">
                    <SwankAvatar name={entry.author} className="size-6" />
                    <div className="min-w-0">
                      <p>
                        <span className="font-medium">{entry.author}</span>
                        <span className="ml-2 text-xs text-muted-foreground">{entry.time}</span>
                      </p>
                      <p className="mt-0.5 leading-5 whitespace-pre-wrap">{entry.body}</p>
                    </div>
                  </div>
                ))}
                <form
                  className="p-3"
                  onSubmit={(event) => {
                    event.preventDefault()
                    const body = open ? text : reply
                    if (!body.trim()) return
                    say(path, line, body.trim())
                    setText("")
                    setReply("")
                    setWriting(undefined)
                  }}
                >
                  <textarea
                    aria-label={list.length ? "Reply" : "Comment"}
                    placeholder={list.length ? "Reply" : "What should change here?"}
                    autoFocus={open}
                    rows={1}
                    value={open ? text : reply}
                    onChange={(event) => (open ? setText(event.target.value) : setReply(event.target.value))}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) event.currentTarget.form?.requestSubmit()
                      if (event.key === "Escape") setWriting(undefined)
                    }}
                    className={cn(
                      "block w-full resize-none rounded-xl bg-muted/50 px-3 py-2 leading-5 outline-none [field-sizing:content] placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring",
                      open && "min-h-16"
                    )}
                  />
                  <div className="mt-2 flex justify-end gap-2">
                    {open && (
                      <SwankButton size="sm" type="button" onClick={() => setWriting(undefined)}>
                        Cancel
                      </SwankButton>
                    )}
                    {list.length > 0 && !open && (
                      <SwankButton
                        size="sm"
                        type="button"
                        onClick={() => setRemarks(remarks.map((entry) => (list.includes(entry) ? { ...entry, solved: true } : entry)))}
                      >
                        Settle
                      </SwankButton>
                    )}
                    <SwankButton size="sm" variant="primary" type="submit" disabled={!(open ? text : reply).trim()}>
                      {list.length ? "Reply" : "Comment"}
                    </SwankButton>
                  </div>
                </form>
              </>
            )}
          </div>
        </td>
      </tr>
    )
  }
  const checks = [
    { name: "Types", detail: "No errors", time: "14 s" },
    { name: "Tests", detail: "48 passed", time: "31 s" },
    { name: "Clock on real hardware", detail: "Ran for an hour", time: "1 h" },
  ]
  const sections: NavSection[] = [
    {
      items: [
        { label: "For you", icon: Inbox, badge: 1 },
        { label: "Yours", icon: GitPullRequest, badge: 2 },
        { label: "All changes", icon: GitMerge },
        { label: "Releases", icon: Tag },
      ],
    },
    { label: "Projects", items: [{ label: "tide-clock" }, { label: "bird-feeder" }, { label: "attic-sensor" }] },
  ]
  const state = merged
    ? { tone: "violet" as const, text: "Merged" }
    : verdict === "approved"
      ? { tone: "green" as const, text: "Approved" }
      : verdict === "changes"
        ? { tone: "amber" as const, text: "Needs work" }
        : { tone: "blue" as const, text: "Waiting for you" }
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Small Machines", mark: <Cpu />, tint: "bg-neutral-800" }}
          sections={sections}
          active={active}
          onSelect={setActive}
          user={{ name: "Mina Okoye", detail: "Reviewer" }}
        />
      }
      title={<Breadcrumb items={["tide-clock", "Change 212"]} />}
      actions={
        <>
          <SwankButton size="sm" variant={verdict === "approved" ? "outline" : "primary"} onClick={() => setFinishing(true)} disabled={merged}>
            Finish review
          </SwankButton>
          {verdict === "approved" && (
            <SwankButton
              size="sm"
              variant="primary"
              disabled={merged || threads.length > 0}
              onClick={() => {
                setMerged(true)
                toast("Change 212 is merged", { tone: "success" })
              }}
            >
              <GitMerge />
              {merged ? "Merged" : "Merge"}
            </SwankButton>
          )}
          <ThemeToggle className="max-sm:hidden" />
        </>
      }
    >
      {active !== "For you" && (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<Inbox />}
            title={`${active} goes here`}
            description="This screen shows one change. Put your own page behind this link."
            action={<SwankButton onClick={() => setActive("For you")}>Back to the change</SwankButton>}
          />
        </div>
      )}
      <div className={cn("h-full overflow-y-auto", active !== "For you" && "hidden")}>
        <div className="px-5 pt-6 md:px-8">
          <h1 className="text-xl font-semibold tracking-tight">Stop the tide hand from jumping at midnight</h1>
          <div className="mt-2 mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-muted-foreground">
            <Badge tone={state.tone}>{state.text}</Badge>
            <span className="flex items-center gap-1.5">
              <SwankAvatar name="Romy Keller" className="size-5" />
              Romy Keller, 3 hours ago
            </span>
            <span className="font-mono text-xs">midnight-drift</span>
          </div>
          <UnderlineTabs
            label="Change"
            value={tab}
            onValueChange={setTab}
            tabs={[
              { value: "Files", label: "Files", count: changed.length },
              { value: "Talk", label: "Talk", count: remarks.length },
              { value: "Checks", label: "Checks", count: checks.length },
            ]}
            trailing={
              <span className="text-xs tabular-nums max-sm:hidden">
                <span className={tones.green.text}>+{sum("add")}</span> <span className={tones.red.text}>-{sum("cut")}</span>
              </span>
            }
          />
        </div>
        {tab === "Files" && (
          <div className="flex items-start gap-6 px-5 py-5 md:px-8">
            <nav aria-label="Changed files" className="sticky top-5 hidden w-60 shrink-0 text-[13px] xl:block">
              <p className="mb-2 px-2 text-xs text-muted-foreground">
                {seen.length} of {changed.length} seen
              </p>
              <ul className="space-y-px">
                {changed.map((file) => (
                  <li key={file.path}>
                    <button
                      type="button"
                      onClick={() => jump(file.path)}
                      className="flex h-8 w-full items-center gap-2 rounded-lg px-2 text-left outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {seen.includes(file.path) ? (
                        <Check aria-label="Seen" className={cn("size-3.5", tones.green.text)} />
                      ) : (
                        <FileCode aria-hidden className="size-3.5 text-muted-foreground" />
                      )}
                      <span className="min-w-0 flex-1 truncate">{file.path.split("/").at(-1)}</span>
                      <span className={cn("text-xs tabular-nums", tones.green.text)}>+{tally(file, "add")}</span>
                      {tally(file, "cut") > 0 && <span className={cn("text-xs tabular-nums", tones.red.text)}>-{tally(file, "cut")}</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="min-w-0 flex-1 space-y-4">
              {changed.map((file) => {
                const done = seen.includes(file.path)
                return (
                  <section
                    key={file.path}
                    id={`file-${file.path}`}
                    aria-label={file.path}
                    className="scroll-mt-4 overflow-hidden rounded-2xl bg-card shadow-xs ring-1 ring-border/70"
                  >
                    <header className="flex h-11 items-center gap-2 border-b border-border/70 pr-3.5 pl-2 text-[13px]">
                      <IconButton
                        small
                        label={done ? "Unfold" : "Fold"}
                        onClick={() => setSeen(done ? seen.filter((entry) => entry !== file.path) : [...seen, file.path])}
                      >
                        <ChevronDown className={cn(done && "-rotate-90")} />
                      </IconButton>
                      <span className="min-w-0 flex-1 truncate font-mono text-xs">
                        <span className="text-muted-foreground">
                          {file.path
                            .split("/")
                            .slice(0, -1)
                            .map((part) => `${part}/`)}
                        </span>
                        {file.path.split("/").at(-1)}
                      </span>
                      <Checkbox
                        label="Seen"
                        checked={done}
                        onCheckedChange={(next) => setSeen(next ? [...seen, file.path] : seen.filter((entry) => entry !== file.path))}
                      />
                    </header>
                    {!done && (
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[34rem] font-mono text-xs leading-5">
                          <tbody>
                            {file.lines.map((line, i) => {
                              const number = line.now ?? line.old ?? 0
                              return line.kind === "gap" ? (
                                <tr key={i}>
                                  <td colSpan={3} className="bg-brand-500/6 px-3 py-1 text-[11px] text-muted-foreground">
                                    {line.text}
                                  </td>
                                </tr>
                              ) : (
                                <React.Fragment key={i}>
                                  <tr className={cn("group", line.kind === "add" && "bg-emerald-500/10", line.kind === "cut" && "bg-red-500/10")}>
                                    <td className="w-10 min-w-10 pl-3 text-right text-muted-foreground/70 tabular-nums select-none">{line.old}</td>
                                    <td className="relative w-14 min-w-14 pr-5 text-right text-muted-foreground/70 tabular-nums select-none">
                                      {line.now}
                                      {line.kind !== "cut" && (
                                        <button
                                          type="button"
                                          aria-label={`Comment on line ${number}`}
                                          onClick={() => {
                                            setWriting({ path: file.path, line: number })
                                            setText("")
                                          }}
                                          className="absolute top-0 -right-2 flex size-5 items-center justify-center rounded-md bg-brand-600 text-white opacity-0 outline-none group-hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"
                                        >
                                          <Plus className="size-3" />
                                        </button>
                                      )}
                                    </td>
                                    <td className="pr-4 whitespace-pre">
                                      <span
                                        aria-label={line.kind === "add" ? "Added" : line.kind === "cut" ? "Removed" : undefined}
                                        className="mr-2 inline-block w-2 text-muted-foreground select-none"
                                      >
                                        {line.kind === "add" ? "+" : line.kind === "cut" ? "-" : ""}
                                      </span>
                                      <Code text={line.text} />
                                    </td>
                                  </tr>
                                  {line.kind !== "cut" && thread(file.path, number)}
                                </React.Fragment>
                              )
                            })}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>
                )
              })}
            </div>
          </div>
        )}
        {tab === "Talk" && (
          <div className="max-w-2xl space-y-5 px-5 py-6 text-[13px] md:px-8">
            <p className="text-sm leading-6">
              The hand went back to zero every night because it followed clock days. It now follows tide days, which are 50 minutes longer. I kept one
              on my desk for a week and it was never more than two minutes off.
            </p>
            <ul className="space-y-4 border-t border-border/70 pt-5">
              {remarks.map((entry) => (
                <li key={entry.id} className="flex gap-3">
                  <SwankAvatar name={entry.author} className="size-7" />
                  <div className="min-w-0">
                    <p>
                      <span className="font-medium">{entry.author}</span>
                      <span className="ml-2 text-xs text-muted-foreground">{entry.time}</span>
                    </p>
                    <p className="mt-0.5 leading-5">{entry.body}</p>
                    <button
                      type="button"
                      onClick={() => jump(entry.path)}
                      className="mt-1 rounded-sm font-mono text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {entry.path}, line {entry.line}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
        {tab === "Checks" && (
          <ul className="mx-5 my-6 max-w-2xl divide-y divide-border/60 rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70 md:mx-8">
            {checks.map((check) => (
              <li key={check.name} className="flex h-12 items-center gap-3 px-4">
                <span className={cn("flex size-5 items-center justify-center rounded-full", tones.green.soft)}>
                  <Check className="size-3" />
                </span>
                <span className="font-medium">{check.name}</span>
                <span className="flex-1 text-muted-foreground">{check.detail}</span>
                <span className="text-muted-foreground tabular-nums">{check.time}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Dialog
        open={finishing}
        onOpenChange={setFinishing}
        title="Finish your review"
        description={
          threads.length
            ? `${threads.length} open ${threads.length === 1 ? "conversation" : "conversations"}. It can merge once they are settled.`
            : "Nothing is left open."
        }
        footer={
          <>
            <SwankButton onClick={() => setFinishing(false)}>Not yet</SwankButton>
            <SwankButton
              variant="primary"
              onClick={() => {
                setVerdict(choice === "Approve" ? "approved" : "changes")
                if (note.trim()) say(changed[0].path, 13, note.trim())
                setNote("")
                setFinishing(false)
                toast(choice === "Approve" ? "You approved this change" : "Romy will see what to change", { tone: "success" })
              }}
            >
              Send
            </SwankButton>
          </>
        }
      >
        <div className="space-y-4">
          <SegmentedControl label="Your answer" options={["Approve", "Ask for changes"]} value={choice} onValueChange={setChoice} />
          <TextArea label="A note" optional rows={3} value={note} onValueChange={setNote} />
        </div>
      </Dialog>
      <Toaster />
    </AppShell>
  )
}
