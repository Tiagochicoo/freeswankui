"use client"

import * as React from "react"
import { ChevronRight } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type ThreadComment = {
  id: string
  author: string
  time: string
  body: string
  /** Marks the author as an assistant. */ agent?: boolean
  details?: { label: string; content: React.ReactNode }
}

/** Colors @mentions in plain text. */
export function withMentions(text: string) {
  return text.split(/(@\w+)/).map((part, i) =>
    part.startsWith("@") ? (
      <span key={i} className="font-medium text-brand-700 dark:text-brand-400">
        {part}
      </span>
    ) : (
      part
    )
  )
}

export function CommentBody({ comment, children }: { comment: ThreadComment; children?: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      {comment.agent ? <AgentMark tile name={comment.author} className="size-6 rounded-full" /> : <SwankAvatar name={comment.author} />}
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2">
          <span className="font-medium">{comment.author}</span>
          {comment.agent && <Badge>Agent</Badge>}
          <span className="text-xs text-muted-foreground">{comment.time}</span>
        </p>
        <p className="mt-0.5 leading-5 text-pretty wrap-anywhere whitespace-pre-line">{withMentions(comment.body)}</p>
        {comment.details && (
          <details className="group mt-1.5">
            <summary className="flex w-fit cursor-pointer list-none items-center min-h-6 gap-1 rounded-sm text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
              <ChevronRight aria-hidden className="size-3 transition-[rotate] group-open:rotate-90" />
              {comment.details.label}
            </summary>
            <div className="mt-2 rounded-lg bg-muted/60 p-3 text-xs">{comment.details.content}</div>
          </details>
        )}
        {children}
      </div>
    </div>
  )
}

export type CommentThreadProps = Omit<React.ComponentProps<"article">, "children"> & {
  /** The first one starts the thread. */ comments: ThreadComment[]
  onReply?: (text: string) => void
  /** Names to offer after someone types @. The authors are offered when it is left out. */ people?: string[]
  placeholder?: string
}

export function CommentThread({ comments, onReply, people, placeholder = "Reply, or type @ to mention", className, ...props }: CommentThreadProps) {
  return (
    <article className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border", className)} {...props}>
      <ul className="space-y-5 p-4">
        {comments.map((comment, i) => (
          <li key={comment.id} className="relative transition-[opacity,translate] duration-300 motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0">
            {i < comments.length - 1 && <span aria-hidden className="absolute top-8 -bottom-3 left-[11.5px] w-px bg-border" />}
            <CommentBody comment={comment} />
          </li>
        ))}
      </ul>
      {onReply && <ReplyField placeholder={placeholder} people={people ?? [...new Set(comments.map((comment) => comment.author))]} onReply={onReply} />}
    </article>
  )
}

function ReplyField({ placeholder, people, onReply }: { placeholder: string; people: string[]; onReply: (text: string) => void }) {
  const [text, setText] = React.useState("")
  const [query, setQuery] = React.useState<string>()
  const [at, setAt] = React.useState(0)
  const field = React.useRef<HTMLTextAreaElement>(null)
  const next = React.useRef<number>(undefined)
  // Puts the caret after the name that was just filled in.
  React.useLayoutEffect(() => {
    if (next.current === undefined) return
    field.current?.focus()
    field.current?.setSelectionRange(next.current, next.current)
    next.current = undefined
  }, [text])
  const id = React.useId()
  const offered = query === undefined ? [] : people.filter((name) => name.toLowerCase().startsWith(query.toLowerCase())).slice(0, 5)
  const read = (value: string, caret: number) => {
    setQuery(value.slice(0, caret).match(/(?:^|\s)@(\w*)$/)?.[1])
    setAt(0)
  }
  const mention = (name: string) => {
    const caret = field.current!.selectionStart
    const start = text.slice(0, caret).replace(/@\w*$/, `@${name.split(" ")[0]} `)
    setText(start + text.slice(caret))
    setQuery(undefined)
    next.current = start.length
  }
  const send = () => {
    if (!text.trim()) return
    onReply(text.trim())
    setText("")
    setQuery(undefined)
  }
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
      className="relative px-2 pb-2"
    >
      {offered.length > 0 && (
        <ul
          id={id}
          role="listbox"
          aria-label="People"
          className="absolute bottom-full left-2 z-10 mb-1 w-56 rounded-xl bg-popover p-1 shadow-lg ring-1 ring-border transition-[opacity,translate] duration-150 motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0"
        >
          {offered.map((name, i) => (
            <li
              key={name}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === at}
              onPointerEnter={() => setAt(i)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => mention(name)}
              className={cn("flex h-8 cursor-default items-center gap-2 rounded-lg px-2", i === at && "bg-muted")}
            >
              <SwankAvatar name={name} className="size-5" />
              {name}
            </li>
          ))}
        </ul>
      )}
      <div className="flex items-end gap-2 rounded-xl bg-muted/60 p-1 pl-3 ring-1 ring-transparent transition-shadow focus-within:bg-card focus-within:ring-foreground/22">
        <textarea
          ref={field}
          rows={1}
          role="combobox"
          aria-label="Reply"
          aria-expanded={offered.length > 0}
          aria-controls={id}
          aria-autocomplete="list"
          aria-activedescendant={offered.length > 0 ? `${id}-${at}` : undefined}
          placeholder={placeholder}
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            read(event.target.value, event.target.selectionStart)
          }}
          onBlur={() => setQuery(undefined)}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return
            if (offered.length > 0) {
              const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
              if (step) {
                event.preventDefault()
                return setAt((at + step + offered.length) % offered.length)
              }
              if (event.key === "Enter" || event.key === "Tab") {
                event.preventDefault()
                return mention(offered[at])
              }
              if (event.key === "Escape") {
                event.stopPropagation()
                return setQuery(undefined)
              }
            }
            if (event.key !== "Enter" || event.shiftKey) return
            event.preventDefault()
            send()
          }}
          className="field-sizing-content max-h-32 min-w-0 flex-1 resize-none bg-transparent py-1.5 leading-5 outline-none placeholder:text-muted-foreground pointer-coarse:text-base"
        />
        <SwankButton type="submit" size="md" variant="primary" disabled={!text.trim()} className="disabled:bg-foreground/8 disabled:text-muted-foreground disabled:opacity-100 disabled:shadow-none disabled:inset-shadow-none disabled:bg-none dark:disabled:inset-shadow-none">
          Reply
        </SwankButton>
      </div>
    </form>
  )
}
