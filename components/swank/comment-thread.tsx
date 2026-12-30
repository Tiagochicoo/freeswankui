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
      <span key={i} className="font-medium text-blue-700 dark:text-blue-400">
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
        <p className="mt-0.5 leading-5 whitespace-pre-line">{withMentions(comment.body)}</p>
        {comment.details && (
          <details className="group mt-2">
            <summary className="flex w-fit cursor-pointer list-none items-center gap-1 rounded text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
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

export function CommentThread({
  comments,
  onReply,
  className,
}: {
  /** The first one starts the thread. */ comments: ThreadComment[]
  onReply?: (text: string) => void
  className?: string
}) {
  const [text, setText] = React.useState("")
  const send = () => {
    if (text.trim()) {
      onReply?.(text.trim())
      setText("")
    }
  }
  return (
    <article className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="p-4">
        <CommentBody comment={comments[0]} />
      </div>
      {comments.length > 1 && (
        <ul className="space-y-4 border-t border-border/70 p-4">
          {comments.slice(1).map((comment) => (
            <li key={comment.id}>
              <CommentBody comment={comment} />
            </li>
          ))}
        </ul>
      )}
      {onReply && (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            send()
          }}
          className="flex items-center gap-2 border-t border-border/70 p-2 pl-4"
        >
          <input
            aria-label="Reply"
            placeholder="Reply, or type @ to mention"
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="h-8 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
          />
          <SwankButton type="submit" size="sm" variant="primary" disabled={!text.trim()}>
            Reply
          </SwankButton>
        </form>
      )}
    </article>
  )
}
