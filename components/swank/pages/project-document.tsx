"use client"

import * as React from "react"
import {
  ArrowUp,
  Copy,
  FileText,
  GripVertical,
  Heading2,
  LayoutList,
  type LucideIcon,
  MessageSquare,
  Pilcrow,
  Plus,
  Quote,
  SquareCheck,
  Star,
  Trash2,
} from "lucide-react"

import { Breadcrumb } from "@/components/swank/app-shell"
import { AvatarStack } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { FeedbackFeed, type PanelComment } from "@/components/swank/feedback-feed"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { IconButton } from "@/components/swank/icon-button"
import { Badge } from "@/components/swank/badge"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type BlockType = "heading" | "text" | "todo" | "bullet" | "quote"
type Block = { id: string; type: BlockType; text: string; done?: boolean }
const kinds: { type: BlockType; label: string; hint: string; icon: LucideIcon }[] = [
  { type: "text", label: "Text", hint: "Plain writing", icon: Pilcrow },
  { type: "heading", label: "Heading", hint: "Starts a section", icon: Heading2 },
  { type: "bullet", label: "List", hint: "A bullet point", icon: LayoutList },
  { type: "todo", label: "Task", hint: "Something to tick off", icon: SquareCheck },
  { type: "quote", label: "Callout", hint: "Stands out from the rest", icon: Quote },
]
const blocksOf = (list: [BlockType, string, boolean?][]): Block[] => list.map(([type, text, done], i) => ({ id: `b${i}`, type, text, done }))
const firstBlocks = blocksOf([
  ["heading", "Why now"],
  [
    "text",
    "One in three support messages asks where an order is. People can not see it on their own, so they write to us and wait half a day for an answer.",
  ],
  ["quote", "Goal: cut “where is my order” messages by half before the spring range."],
  ["heading", "What we will build"],
  [
    "text",
    "A page each customer opens from their order email. No account, no password. It shows where the parcel is, what is inside and how to change the delivery.",
  ],
  ["bullet", "Live parcel status with the day it arrives"],
  ["bullet", "Change the address until the parcel leaves"],
  ["bullet", "Report a broken item with a photo"],
  ["heading", "Before we start"],
  ["todo", "Talk to eight customers who wrote in last month", true],
  ["todo", "Check what the delivery company can send us", true],
  ["todo", "Agree on the first version with support"],
  ["heading", "Not this time"],
  ["text", "Returns stay as they are. They need a change in the warehouse first, and that is its own project."],
])
const firstComments: PanelComment[] = [
  { id: "1", author: "Mina Okoye", time: "1 hour ago", body: "Half feels right. We had 412 of these in November.", on: "Goal: cut messages by half" },
  {
    id: "2",
    author: "Ryo Tanabe",
    time: "40 min ago",
    body: "The delivery company sends updates every 15 minutes, so “live” is a stretch. @Ana maybe “latest”?",
    on: "Live parcel status",
  },
  { id: "3", author: "Leela Varma", time: "Yesterday", body: "Added the sketches to the design file.", resolved: true },
]
const styles: Record<BlockType, string> = {
  heading: "pt-5 text-xl font-semibold tracking-[-0.02em]",
  text: "text-[15px] leading-7 text-foreground/90",
  bullet: "text-[15px] leading-7 text-foreground/90",
  todo: "text-[15px] leading-7",
  quote: "text-[15px] leading-6 font-medium",
}

export function ProjectDocument() {
  const [title, setTitle] = React.useState("Order tracking for customers")
  const [blocks, setBlocks] = React.useState(firstBlocks)
  const [comments, setComments] = React.useState(firstComments)
  const [panel, setPanel] = React.useState(true)
  const [slash, setSlash] = React.useState<{ id: string; at: number }>()
  // The heading you are reading, for the outline.
  const jumping = React.useRef(0)
  const [section, setSection] = React.useState<string | undefined>("b0")
  const [star, setStar] = React.useState(false)
  const fields = React.useRef(new Map<string, HTMLTextAreaElement>())
  const [focus, setFocus] = React.useState<string>()
  React.useEffect(() => {
    if (!focus) return
    const field = fields.current.get(focus)
    field?.focus()
    field?.setSelectionRange(field.value.length, field.value.length)
    setFocus(undefined)
  }, [focus])
  React.useEffect(() => {
    if (window.matchMedia("(max-width: 64rem)").matches) setPanel(false)
  }, [])
  const patch = (id: string, change: Partial<Block>) => setBlocks((old) => old.map((block) => (block.id === id ? { ...block, ...change } : block)))
  const query = slash
    ? (blocks
        .find((block) => block.id === slash.id)
        ?.text.slice(1)
        .toLowerCase() ?? "")
    : ""
  const offered = kinds.filter((kind) => kind.label.toLowerCase().includes(query))
  const words = blocks.reduce((sum, block) => sum + block.text.split(/\s+/).filter(Boolean).length, 0)
  const tasks = blocks.filter((block) => block.type === "todo")
  const insert = (after: number, type: BlockType, text = "") => {
    const id = crypto.randomUUID()
    setBlocks((old) => [...old.slice(0, after + 1), { id, type, text }, ...old.slice(after + 1)])
    setFocus(id)
  }
  const choose = (type: BlockType) => {
    if (!slash) return
    patch(slash.id, { type, text: "" })
    setFocus(slash.id)
    setSlash(undefined)
  }
  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>, block: Block, i: number) => {
    if (slash?.id === block.id && offered.length > 0) {
      const moves: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 }
      if (event.key in moves) setSlash({ ...slash, at: (slash.at + moves[event.key] + offered.length) % offered.length })
      else if (event.key === "Enter") choose(offered[Math.min(slash.at, offered.length - 1)].type)
      else if (event.key === "Escape") setSlash(undefined)
      else return
      return event.preventDefault()
    }
    const at = event.currentTarget.selectionStart
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      if (!block.text && block.type !== "text") return patch(block.id, { type: "text" })
      patch(block.id, { text: block.text.slice(0, at) })
      insert(i, block.type === "bullet" || block.type === "todo" ? block.type : "text", block.text.slice(at))
    } else if (event.key === "Backspace" && !block.text && blocks.length > 1) {
      event.preventDefault()
      setBlocks(blocks.filter((entry) => entry.id !== block.id))
      setFocus(blocks[Math.max(0, i - 1)].id === block.id ? blocks[1].id : blocks[i - 1].id)
    } else if (event.key === "ArrowUp" && at === 0 && blocks[i - 1]) setFocus(blocks[i - 1].id)
    else if (event.key === "ArrowDown" && at === block.text.length && blocks[i + 1]) setFocus(blocks[i + 1].id)
  }
  return (
    <div className="flex h-dvh flex-col bg-background text-sm text-foreground">
      <header className="flex h-13 shrink-0 items-center gap-2 border-b border-border/70 px-3 sm:px-4">
        <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-[7px] bg-sky-600 text-white">
          <FileText className="size-3.5" />
        </span>
        <div className="min-w-0 truncate text-[13px]">
          <Breadcrumb items={["Parcelwise", "Plans", title || "Untitled"]} />
        </div>
        <IconButton small label={star ? "Remove star" : "Add star"} pressed={star} onClick={() => setStar(!star)}>
          <Star className={cn(star && "fill-amber-400 text-amber-400")} />
        </IconButton>
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <span className="mr-1 text-xs text-muted-foreground max-md:hidden">Saved just now</span>
          <AvatarStack names={["Ryo Tanabe", "Mina Okoye", "Leela Varma"]} className="max-sm:hidden" />
          <SwankButton size="sm" onClick={() => toast("Link copied", { tone: "success" })}>
            Share
          </SwankButton>
          <IconButton small label="Comments" pressed={panel} onClick={() => setPanel(!panel)}>
            <MessageSquare />
          </IconButton>
          <ThemeToggle />
        </div>
      </header>
      <div className="relative flex min-h-0 flex-1">
        <nav aria-label="Outline" className="hidden w-56 shrink-0 overflow-y-auto p-4 xl:block">
          <h2 className="mb-2 px-2 text-xs text-muted-foreground">On this page</h2>
          <ul>
            {blocks
              .filter((block) => block.type === "heading")
              .map((block) => (
                <li key={block.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSection(block.id)
                      jumping.current = Date.now()
                      fields.current.get(block.id)?.scrollIntoView({
                        block: "start",
                        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                      })
                    }}
                    aria-current={section === block.id ? "location" : undefined}
                    className="w-full truncate rounded-lg px-2 py-1.5 text-left text-[13px] text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current]:bg-muted aria-[current]:font-medium aria-[current]:text-foreground"
                  >
                    {block.text || "Untitled section"}
                  </button>
                </li>
              ))}
          </ul>
        </nav>
        <main
          className="min-w-0 flex-1 overflow-y-auto"
          onScroll={(event) => {
            // A click on the outline already says where you are going.
            if (Date.now() - jumping.current < 900) return
            const main = event.currentTarget
            const line = main.getBoundingClientRect().top + 160
            const ids = blocks.filter((block) => block.type === "heading").map((block) => block.id)
            const end = main.scrollTop + main.clientHeight >= main.scrollHeight - 4
            setSection(end ? ids.at(-1) : (ids.findLast((id) => (fields.current.get(id)?.getBoundingClientRect().top ?? Infinity) < line) ?? ids[0]))
          }}
        >
          <div className="mx-auto max-w-2xl px-6 py-10 sm:py-14">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge appearance="outline" tone="amber">
                In review
              </Badge>
              <span className="text-xs text-muted-foreground">Written by Ana Beck</span>
            </div>
            <textarea
              aria-label="Title"
              rows={1}
              placeholder="Untitled"
              value={title}
              onChange={(event) => setTitle(event.target.value.replace(/\n/g, ""))}
              className="[field-sizing:content] w-full resize-none bg-transparent text-3xl leading-10 font-semibold tracking-[-0.035em] outline-none placeholder:text-muted-foreground/60 sm:text-4xl sm:leading-11"
            />
            <dl className="mt-5 mb-2 flex flex-wrap gap-x-8 gap-y-2 border-y border-border/70 py-3 text-[13px]">
              {[
                ["Owner", "Ana Beck"],
                ["Ships", "March 2"],
                ["Tasks", `${tasks.filter((task) => task.done).length} of ${tasks.length}`],
                ["Length", `${words} words`],
              ].map(([term, value]) => (
                <div key={term} className="flex gap-2">
                  <dt className="text-muted-foreground">{term}</dt>
                  <dd className="font-medium tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="space-y-1.5">
              {blocks.map((block, i) => (
                <div
                  key={block.id}
                  className={cn(
                    "group relative flex items-start gap-2.5",
                    block.type === "quote" && "my-4! rounded-2xl bg-sky-500/10 p-4 text-sky-950 dark:text-sky-100"
                  )}
                >
                  <DropdownMenu
                    label="Block"
                    placement="bottom-start"
                    trigger={<GripVertical />}
                    triggerProps={{
                      variant: "ghost",
                      size: "icon-sm",
                      "aria-label": "Block options",
                      className:
                        "absolute top-0.5 -left-8 size-6 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 aria-expanded:opacity-100",
                    }}
                    items={[
                      {
                        label: "Turn into",
                        icon: <Pilcrow />,
                        items: kinds.map((kind) => ({
                          label: kind.label,
                          icon: <kind.icon />,
                          checked: kind.type === block.type,
                          onSelect: () => patch(block.id, { type: kind.type }),
                        })),
                      },
                      {
                        label: "Move up",
                        icon: <ArrowUp />,
                        disabled: i === 0,
                        onSelect: () => setBlocks([...blocks.slice(0, i - 1), block, blocks[i - 1], ...blocks.slice(i + 1)]),
                      },
                      { label: "Duplicate", icon: <Copy />, onSelect: () => insert(i, block.type, block.text) },
                      "separator",
                      {
                        label: "Delete",
                        icon: <Trash2 />,
                        danger: true,
                        onSelect: () => setBlocks(blocks.length > 1 ? blocks.filter((entry) => entry.id !== block.id) : blocks),
                      },
                    ]}
                  />
                  {block.type === "bullet" && <span aria-hidden className="mt-3 ml-1.5 size-1.5 shrink-0 rounded-full bg-foreground/60" />}
                  {block.type === "todo" && (
                    <span className="mt-1.5">
                      <Checkbox
                        label={<span className="sr-only">{block.text || "Task"}</span>}
                        checked={Boolean(block.done)}
                        onCheckedChange={(done) => patch(block.id, { done })}
                      />
                    </span>
                  )}
                  <textarea
                    ref={(field) => {
                      if (field) fields.current.set(block.id, field)
                      else fields.current.delete(block.id)
                    }}
                    rows={1}
                    aria-label={kinds.find((kind) => kind.type === block.type)!.label}
                    placeholder={block.type === "text" ? "Write, or type / for blocks" : kinds.find((kind) => kind.type === block.type)!.label}
                    value={block.text}
                    onChange={(event) => {
                      const text = event.target.value
                      patch(block.id, { text })
                      setSlash(/^\/\w*$/.test(text) ? { id: block.id, at: 0 } : undefined)
                    }}
                    onBlur={() => setSlash(undefined)}
                    onKeyDown={(event) => onKeyDown(event, block, i)}
                    className={cn(
                      "[field-sizing:content] w-full resize-none bg-transparent outline-none placeholder:text-muted-foreground/60",
                      styles[block.type],
                      block.done && block.type === "todo" && "text-muted-foreground line-through"
                    )}
                  />
                  {slash?.id === block.id && offered.length > 0 && (
                    <ul
                      role="listbox"
                      aria-label="Blocks"
                      className="absolute top-full left-0 z-20 mt-1 w-60 rounded-xl bg-popover p-1 text-[13px] shadow-lg ring-1 ring-border"
                    >
                      {offered.map((kind, at) => (
                        <li
                          key={kind.type}
                          role="option"
                          aria-selected={at === slash.at}
                          onPointerDown={(event) => {
                            event.preventDefault()
                            choose(kind.type)
                          }}
                          className="flex cursor-default items-center gap-3 rounded-lg p-2 hover:bg-accent aria-selected:bg-accent"
                        >
                          <span aria-hidden className="flex size-8 items-center justify-center rounded-lg bg-background ring-1 ring-border">
                            <kind.icon className="size-4" />
                          </span>
                          <span>
                            <span className="block font-medium">{kind.label}</span>
                            <span className="text-xs text-muted-foreground">{kind.hint}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => insert(blocks.length - 1, "text")}
              className="mt-3 flex items-center gap-2 rounded-lg py-1 text-[13px] text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Plus aria-hidden className="size-3.5" />
              Add a block
            </button>
          </div>
        </main>
        {panel && (
          <aside className="w-80 shrink-0 border-l border-border/70 max-lg:absolute max-lg:inset-y-0 max-lg:right-0 max-lg:z-30 max-lg:bg-background max-lg:shadow-xl max-sm:w-full">
            <FeedbackFeed
              className="h-full rounded-none bg-transparent shadow-none ring-0"
              comments={comments}
              onResolve={(id, resolved) => setComments(comments.map((comment) => (comment.id === id ? { ...comment, resolved } : comment)))}
              onSend={(body) => setComments([{ id: crypto.randomUUID(), author: "Ana Beck", time: "Just now", body }, ...comments])}
            />
          </aside>
        )}
      </div>
      <Toaster />
    </div>
  )
}
