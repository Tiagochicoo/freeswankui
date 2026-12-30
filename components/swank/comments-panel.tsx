"use client"

import * as React from "react"
import { ArrowUp, Check, Undo2 } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { CommentBody, type ThreadComment } from "@/components/swank/comment-thread"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type PanelComment = ThreadComment & { resolved?: boolean; /** A quote or place the comment is about. */ on?: string }

export function CommentsPanel({
  comments,
  onResolve,
  onSend,
  commands = [],
  className,
}: {
  comments: PanelComment[]
  onResolve: (id: string, resolved: boolean) => void
  onSend: (text: string) => void
  /** Slash commands to offer, such as "/edit". */ commands?: { name: string; hint: string }[]
  className?: string
}) {
  const [filter, setFilter] = React.useState<"Open" | "Resolved" | "All">("Open")
  const [text, setText] = React.useState("")
  const shown = comments.filter((comment) => filter === "All" || Boolean(comment.resolved) === (filter === "Resolved"))
  const offered = text.startsWith("/") && !text.includes(" ") ? commands.filter((command) => command.name.startsWith(text)) : []
  return (
    <section aria-label="Comments" className={cn("flex w-full flex-col rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <header className="flex items-center justify-between p-3 pl-4">
        <h3 className="font-medium">Comments</h3>
        <SegmentedControl label="Show" options={["Open", "Resolved", "All"]} value={filter} onValueChange={setFilter} />
      </header>
      <ul className="min-h-24 flex-1 divide-y divide-border/70 overflow-y-auto border-y border-border/70">
        {shown.map((comment) => (
          <li key={comment.id} className={cn("group p-4", comment.resolved && "opacity-60")}>
            {comment.on && <p className="mb-2 truncate border-l-2 border-amber-400 pl-2 text-xs text-muted-foreground">{comment.on}</p>}
            <CommentBody comment={comment}>
              <SwankButton size="sm" variant="ghost" className="mt-1.5 -ml-2.5" onClick={() => onResolve(comment.id, !comment.resolved)}>
                {comment.resolved ? <Undo2 /> : <Check />}
                {comment.resolved ? "Reopen" : "Resolve"}
              </SwankButton>
            </CommentBody>
          </li>
        ))}
        {shown.length === 0 && (
          <li className="p-8 text-center text-muted-foreground">No {filter === "All" ? "" : `${filter.toLowerCase()} `}comments.</li>
        )}
      </ul>
      <form
        className="relative p-2"
        onSubmit={(event) => {
          event.preventDefault()
          if (!text.trim()) return
          onSend(text.trim())
          setText("")
        }}
      >
        {offered.length > 0 && (
          <ul className="absolute inset-x-2 bottom-full mb-1 rounded-xl bg-popover p-1 shadow-lg ring-1 ring-border">
            {offered.map((command) => (
              <li key={command.name}>
                <button
                  type="button"
                  onClick={() => setText(`${command.name} `)}
                  className="flex w-full gap-3 rounded-lg px-2.5 py-1.5 text-left outline-none hover:bg-accent focus-visible:bg-accent"
                >
                  <span className="font-mono text-xs leading-5 font-medium">{command.name}</span>
                  <span className="text-muted-foreground">{command.hint}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-end gap-2 rounded-xl bg-muted/60 p-1 pl-3 transition-shadow focus-within:ring-2 focus-within:ring-ring/40">
          <textarea
            rows={1}
            aria-label="Add a comment"
            placeholder={commands.length ? "Comment, or type / for commands" : "Add a comment"}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return
              event.preventDefault()
              event.currentTarget.form?.requestSubmit()
            }}
            className="field-sizing-content max-h-32 min-h-8 min-w-0 flex-1 resize-none bg-transparent py-1.5 leading-5 outline-none placeholder:text-muted-foreground"
          />
          <SwankButton type="submit" size="icon-sm" variant="primary" aria-label="Send" disabled={!text.trim()} className="disabled:bg-none dark:disabled:inset-shadow-none">
            <ArrowUp />
          </SwankButton>
        </div>
      </form>
    </section>
  )
}
