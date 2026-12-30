"use client"

import * as React from "react"
import { AtSign, Hash, ImageIcon, MessageCircle, MessagesSquare, PanelLeft, Paperclip, Search, Trash2, X } from "lucide-react"

import { AvatarStack, SwankAvatar } from "@/components/swank/avatar"
import { CountBadge } from "@/components/swank/badge"
import { withMentions } from "@/components/swank/comment-thread"
import { EmptyState } from "@/components/swank/empty-state"
import { IconButton } from "@/components/swank/icon-button"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { Separator } from "@/components/swank/separator"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

type Message = {
  id: string
  who: string
  at: string
  text: string
  reactions?: Record<string, string[]>
  replies?: Message[]
  file?: { name: string; size: string }
  edited?: boolean
}
const me = "Ana Beck"
const people = [
  { name: "Leela Varma", role: "Design lead", status: "online" },
  { name: "Ryo Tanabe", role: "Engineer", status: "online" },
  { name: "Idris Kaplan", role: "Product", status: "busy" },
  { name: "Mina Okoye", role: "Support lead", status: "away" },
  { name: "Tom Reed", role: "Sales", status: "offline" },
] as const
const topics: Record<string, string> = {
  launch: "Everything for the January release",
  design: "Work in progress, early feedback welcome",
  support: "What customers are asking about",
  random: "Lunch, dogs and good links",
}
const firstMessages: Record<string, Message[]> = {
  launch: [
    {
      id: "1",
      who: "Idris Kaplan",
      at: "9:02",
      text: "Morning! Two weeks to go. I moved the date for the help pages to Friday so support has time to read them.",
    },
    {
      id: "2",
      who: "Leela Varma",
      at: "9:14",
      text: "New hero is ready. I kept the short headline, it reads better on phones.",
      file: { name: "hero-round-3.png", size: "1.2 MB" },
      reactions: { "🎉": ["Idris Kaplan", "Ryo Tanabe"], "👀": [me] },
      replies: [
        { id: "2a", who: "Ryo Tanabe", at: "9:20", text: "Looks great. Can I get it at double size?" },
        { id: "2b", who: "Leela Varma", at: "9:22", text: "Uploading now." },
      ],
    },
    {
      id: "3",
      who: "Ryo Tanabe",
      at: "9:41",
      text: "Import is down from 40 seconds to 6 on big files. I want one more day of testing before we turn it on for everyone.",
      reactions: { "🚀": ["Leela Varma", "Idris Kaplan", "Mina Okoye"] },
    },
    { id: "4", who: "Mina Okoye", at: "10:05", text: "I have 12 customers who asked for this. @Ana can I tell them it is coming in January?" },
  ],
  design: [
    { id: "5", who: "Leela Varma", at: "8:50", text: "Trying a warmer gray for the empty states. Thoughts?", reactions: { "❤️": ["Ana Beck"] } },
    { id: "6", who: "Tom Reed", at: "9:33", text: "Much friendlier than before." },
  ],
  support: [
    { id: "7", who: "Mina Okoye", at: "9:10", text: "Three people could not find the export button this morning. It might be the new menu." },
  ],
  random: [
    {
      id: "8",
      who: "Tom Reed",
      at: "Yesterday",
      text: "The bakery next door has cardamom buns again. This is not a drill.",
      reactions: { "🔥": ["Leela Varma", "Ryo Tanabe", "Mina Okoye", "Idris Kaplan"] },
    },
  ],
  "Leela Varma": [{ id: "9", who: "Leela Varma", at: "9:30", text: "Do you have ten minutes for the settings page today?" }],
  "Ryo Tanabe": [{ id: "10", who: "Ryo Tanabe", at: "Yesterday", text: "Thanks for the review!" }],
}
const answers = [
  "On it.",
  "Good call, I will update the plan.",
  "Makes sense to me. Let me check and come back to you.",
  "Yes, that works for Friday.",
]

export function TeamChat() {
  const [messages, setMessages] = React.useState(firstMessages)
  const [room, setRoom] = React.useState("launch")
  const [unread, setUnread] = React.useState<Record<string, number>>({ support: 2, "Leela Varma": 1 })
  const [thread, setThread] = React.useState<string | undefined>("2")
  const [typing, setTyping] = React.useState<{ who: string; room: string }>()
  const [query, setQuery] = React.useState("")
  const [menu, setMenu] = React.useState(false)
  const end = React.useRef<HTMLDivElement>(null)
  const list = messages[room] ?? []
  const open = list.find((message) => message.id === thread)
  const direct = !(room in topics)
  const person = people.find((entry) => entry.name === room)

  React.useEffect(() => {
    end.current?.scrollIntoView({ block: "end" })
  }, [list.length, room, typing])

  // On small screens the thread covers the channel, so it starts closed.
  React.useEffect(() => {
    if (window.matchMedia("(max-width: 64rem)").matches) setThread(undefined)
  }, [])

  // One teammate writes back. Replace this with your socket.
  React.useEffect(() => {
    if (!typing) return
    const timer = setTimeout(() => {
      setMessages((all) => ({
        ...all,
        [typing.room]: [
          ...(all[typing.room] ?? []),
          { id: crypto.randomUUID(), who: typing.who, at: "Now", text: answers[(all[typing.room]?.length ?? 0) % answers.length] },
        ],
      }))
      setTyping(undefined)
    }, 1900)
    return () => clearTimeout(timer)
  }, [typing])

  const go = (name: string) => {
    setRoom(name)
    setThread(undefined)
    setUnread((old) => ({ ...old, [name]: 0 }))
    setMenu(false)
  }
  const send = (text: string) => {
    setMessages({ ...messages, [room]: [...list, { id: crypto.randomUUID(), who: me, at: "Now", text }] })
    setTyping({
      who: direct
        ? room
        : text.includes("@")
          ? (people.find((entry) => text.includes(`@${entry.name.split(" ")[0]}`))?.name ?? "Idris Kaplan")
          : "Idris Kaplan",
      room,
    })
  }
  const update = (id: string, change: (message: Message) => Message) =>
    setMessages({ ...messages, [room]: list.map((message) => (message.id === id ? change(message) : message)) })
  const react = (id: string, emoji: string) =>
    update(id, (message) => {
      const who = message.reactions?.[emoji] ?? []
      const next = who.includes(me) ? who.filter((name) => name !== me) : [...who, me]
      const { [emoji]: _, ...rest } = message.reactions ?? {}
      return { ...message, reactions: next.length ? { ...message.reactions, [emoji]: next } : rest }
    })
  const shown = query.trim() ? list.filter((message) => `${message.who} ${message.text}`.toLowerCase().includes(query.trim().toLowerCase())) : list

  const Row = ({ name, icon, detail }: { name: string; icon: React.ReactNode; detail?: string }) => (
    <li>
      <button
        type="button"
        aria-current={room === name ? "page" : undefined}
        onClick={() => go(name)}
        className={cn(
          "flex h-8 w-full items-center gap-2 rounded-lg px-2 text-left text-foreground/75 outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring aria-[current]:bg-foreground/7 aria-[current]:font-medium aria-[current]:text-foreground",
          Boolean(unread[name]) && "font-medium text-foreground"
        )}
      >
        {icon}
        <span className="truncate">{detail ?? name}</span>
        {Boolean(unread[name]) && <CountBadge className="ml-auto" count={unread[name]} label="unread messages" />}
      </button>
    </li>
  )
  return (
    <div className="flex h-dvh overflow-hidden bg-background text-[13px] text-foreground">
      <aside
        aria-label="Channels"
        className={cn(
          "flex w-60 shrink-0 flex-col border-r border-border/70 bg-sidebar max-md:absolute max-md:inset-y-0 max-md:z-40 max-md:w-full",
          !menu && "max-md:hidden"
        )}
      >
        <header className="flex h-13 items-center gap-2 px-4">
          <span aria-hidden className="flex size-6 items-center justify-center rounded-md bg-rose-600 text-white">
            <MessagesSquare className="size-3.5" />
          </span>
          <h1 className="font-medium">Paperkite Team</h1>
          <IconButton small label="Close menu" className="ml-auto md:hidden" onClick={() => setMenu(false)}>
            <X />
          </IconButton>
        </header>
        <nav aria-label="Rooms" className="min-h-0 flex-1 space-y-4 overflow-y-auto px-2 pt-1">
          <div>
            <h2 className="px-2 pb-1 text-[11px] leading-5 text-muted-foreground">Channels</h2>
            <ul>
              {Object.keys(topics).map((name) => (
                <Row key={name} name={name} icon={<Hash aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />} />
              ))}
            </ul>
          </div>
          <div>
            <h2 className="px-2 pb-1 text-[11px] leading-5 text-muted-foreground">Direct messages</h2>
            <ul>
              {people.map((entry) => (
                <Row
                  key={entry.name}
                  name={entry.name}
                  icon={<SwankAvatar name={entry.name} status={entry.status} className="size-5 text-[8px]" />}
                />
              ))}
            </ul>
          </div>
        </nav>
        <footer className="flex items-center gap-2.5 border-t border-border/70 px-4 py-3">
          <SwankAvatar name={me} status="online" />
          <div className="leading-4">
            <p className="font-medium">{me}</p>
            <p className="text-xs text-muted-foreground">Online</p>
          </div>
          <ThemeToggle className="ml-auto" />
        </footer>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-13 shrink-0 items-center gap-2 border-b border-border/70 px-3 sm:px-4">
          <IconButton small label="Channels" className="md:hidden" onClick={() => setMenu(true)}>
            <PanelLeft />
          </IconButton>
          {person ? (
            <SwankAvatar name={room} status={person.status} className="size-6 text-[9px]" />
          ) : (
            <Hash aria-hidden className="size-4 text-muted-foreground" />
          )}
          <h2 className="font-medium">{room}</h2>
          <p className="truncate text-muted-foreground max-sm:hidden">{person?.role ?? topics[room]}</p>
          <label className="ml-auto flex h-8 w-44 items-center gap-2 rounded-lg bg-muted/60 px-2.5 focus-within:ring-2 focus-within:ring-ring max-sm:w-28">
            <Search aria-hidden className="size-3.5 text-muted-foreground" />
            <input
              aria-label="Search messages"
              placeholder="Search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent outline-none"
            />
          </label>
          {!direct && <AvatarStack names={people.map((entry) => entry.name)} max={3} className="max-lg:hidden" />}
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="flex min-h-full flex-col justify-end py-4">
            {!query && (
              <div className="px-5 pb-5">
                <span aria-hidden className="mb-3 flex size-11 items-center justify-center rounded-2xl bg-muted [&_svg]:size-5">
                  {direct ? <SwankAvatar name={room} className="size-11 rounded-2xl text-sm" /> : <Hash />}
                </span>
                <h3 className="text-lg font-semibold tracking-[-0.02em]">{direct ? room : `Welcome to #${room}`}</h3>
                <p className="text-muted-foreground">
                  {direct
                    ? "This is the start of your messages. Only you two can see them."
                    : `${topics[room]}. Everyone on the team can read along.`}
                </p>
              </div>
            )}
            <Separator className="mx-5 mb-2 w-auto">Today</Separator>
            {shown.map((message) => (
              <Bubble
                key={message.id}
                message={message}
                open={thread === message.id}
                onReact={(emoji) => react(message.id, emoji)}
                onThread={() => setThread(message.id)}
                onDelete={
                  message.who === me ? () => setMessages({ ...messages, [room]: list.filter((entry) => entry.id !== message.id) }) : undefined
                }
              />
            ))}
            {query && shown.length === 0 && <EmptyState icon={<Search />} title="No messages match" description="Try a name or a shorter word." />}
            <div role="status" className="flex h-6 items-center gap-2 px-5 text-xs text-muted-foreground">
              {typing?.room === room && (
                <>
                  <span aria-hidden className="flex gap-0.5">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="size-1 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none"
                        style={{ animationDelay: `${i * 120}ms` }}
                      />
                    ))}
                  </span>
                  {typing.who.split(" ")[0]} is typing
                </>
              )}
            </div>
            <div ref={end} />
          </div>
        </div>
        <div className="px-3 pb-3 sm:px-4">
          <PromptComposer
            key={room}
            placeholder={direct ? `Message ${room.split(" ")[0]}` : `Message #${room}`}
            onSend={send}
            tools={
              <>
                <IconButton label="Attach a file">
                  <Paperclip />
                </IconButton>
                <IconButton label="Mention someone">
                  <AtSign />
                </IconButton>
              </>
            }
          />
        </div>
      </main>

      {open && (
        <aside
          aria-label="Thread"
          className="flex w-80 shrink-0 flex-col border-l border-border/70 bg-background max-lg:absolute max-lg:inset-y-0 max-lg:right-0 max-lg:z-30 max-lg:shadow-xl max-sm:w-full"
        >
          <header className="flex h-13 shrink-0 items-center justify-between border-b border-border/70 px-4">
            <h2 className="font-medium">Thread</h2>
            <IconButton small label="Close thread" onClick={() => setThread(undefined)}>
              <X />
            </IconButton>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto py-3">
            <Bubble message={{ ...open, replies: undefined }} onReact={(emoji) => react(open.id, emoji)} />
            <Separator className="mx-5 my-2 w-auto">
              {open.replies?.length ? `${open.replies.length} ${open.replies.length === 1 ? "reply" : "replies"}` : "No replies yet"}
            </Separator>
            {open.replies?.map((reply) => (
              <Bubble key={reply.id} message={reply} />
            ))}
          </div>
          <div className="p-3">
            <PromptComposer
              placeholder="Reply"
              onSend={(text) =>
                update(open.id, (message) => ({
                  ...message,
                  replies: [...(message.replies ?? []), { id: crypto.randomUUID(), who: me, at: "Now", text }],
                }))
              }
            />
          </div>
        </aside>
      )}
    </div>
  )
}

function Bubble({
  message,
  open,
  onReact,
  onThread,
  onDelete,
}: {
  message: Message
  open?: boolean
  onReact?: (emoji: string) => void
  onThread?: () => void
  onDelete?: () => void
}) {
  return (
    <article className={cn("group relative flex gap-3 px-5 py-2 hover:bg-muted/50", open && "bg-brand-500/6 hover:bg-brand-500/6")}>
      <SwankAvatar name={message.who} className="mt-0.5 size-8" />
      <div className="min-w-0 flex-1 leading-5">
        <p>
          <span className="font-medium">{message.who}</span>
          <span className="ml-2 text-xs text-muted-foreground">{message.at}</span>
        </p>
        <p className="break-words">{withMentions(message.text)}</p>
        {message.file && (
          <div className="mt-2 flex w-fit items-center gap-3 rounded-xl p-2 pr-4 ring-1 ring-border">
            <span
              aria-hidden
              className="flex size-10 items-center justify-center rounded-lg bg-linear-to-br from-lime-200 to-emerald-500 text-emerald-950"
            >
              <ImageIcon className="size-4" />
            </span>
            <span>
              <span className="block font-medium">{message.file.name}</span>
              <span className="text-xs text-muted-foreground">{message.file.size}</span>
            </span>
          </div>
        )}
        {message.reactions && Object.keys(message.reactions).length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1">
            {Object.entries(message.reactions).map(([emoji, who]) => (
              <button
                key={emoji}
                type="button"
                title={who.join(", ")}
                aria-label={`${emoji}, ${who.length}`}
                aria-pressed={who.includes(me)}
                onClick={() => onReact?.(emoji)}
                className="flex h-6 items-center gap-1.5 rounded-full bg-muted/70 px-2 text-xs tabular-nums ring-1 ring-transparent outline-none hover:ring-border focus-visible:ring-ring aria-pressed:bg-brand-500/12 aria-pressed:text-brand-700 aria-pressed:ring-brand-500/40 dark:aria-pressed:text-brand-300"
              >
                {emoji}
                <span>{who.length}</span>
              </button>
            ))}
          </div>
        )}
        {Boolean(message.replies?.length) && (
          <button
            type="button"
            onClick={onThread}
            className="mt-1.5 flex items-center gap-2 rounded-md text-xs font-medium text-brand-700 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring dark:text-brand-400"
          >
            <AvatarStack names={[...new Set(message.replies!.map((reply) => reply.who))]} size="size-5 text-[8px]" />
            {message.replies!.length} {message.replies!.length === 1 ? "reply" : "replies"}
          </button>
        )}
      </div>
      {onReact && (
        <div className="absolute -top-3 right-4 flex rounded-lg bg-popover p-0.5 opacity-0 shadow-sm ring-1 ring-border group-focus-within:opacity-100 group-hover:opacity-100">
          {["👍", "🎉", "❤️"].map((emoji) => (
            <button
              key={emoji}
              type="button"
              aria-label={`React with ${emoji}`}
              onClick={() => onReact(emoji)}
              className="size-7 rounded-md outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            >
              {emoji}
            </button>
          ))}
          {onThread && (
            <IconButton small label="Reply in thread" onClick={onThread}>
              <MessageCircle />
            </IconButton>
          )}
          {onDelete && (
            <IconButton small label="Delete message" onClick={onDelete}>
              <Trash2 />
            </IconButton>
          )}
        </div>
      )}
    </article>
  )
}
