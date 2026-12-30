"use client"

import * as React from "react"
import { Pencil } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { CopyAction } from "@/components/swank/message-actions"
import { cn } from "@/lib/utils"

export type ChatMessageProps = Omit<React.ComponentProps<"div">, "children"> & {
  from: "user" | "assistant"
  children: React.ReactNode
  /** Shown above the message, with `avatar` before it. */
  name?: string
  avatar?: React.ReactNode
  /** A quiet time after the name, or beside the buttons of a user message. */
  time?: string
  /** Files that came with the message. */
  attachments?: React.ReactNode
  /** Extra buttons after the copy button. */
  actions?: React.ReactNode
  /** Plain text for the copy button. Leave it out to hide the button. */
  copyText?: string
  /** Lets people change their own message. It starts from `copyText`. */
  onEdit?: (text: string) => void
  /** Keeps the buttons hidden until the message is pointed at or focused. User messages always do this. */
  quiet?: boolean
}

// Spacing for plain HTML from a markdown renderer. It only touches the top level, so components inside keep their own look.
const prose = cn(
  "[&>*+*]:mt-3 [&>*+h2]:mt-6 [&>*+h3]:mt-5 [&>h2]:text-base [&>h2]:font-semibold [&>h2]:tracking-[-0.01em] [&>h3]:font-semibold",
  "[&>ul:not([class])]:list-disc [&>ul:not([class])]:space-y-1.5 [&>ul:not([class])]:pl-5 [&>ul:not([class])]:marker:text-muted-foreground",
  "[&>ol:not([class])]:list-decimal [&>ol:not([class])]:space-y-1.5 [&>ol:not([class])]:pl-5 [&>ol:not([class])]:marker:text-muted-foreground [&>ol:not([class])]:marker:tabular-nums",
  "[&>p_a]:font-medium [&>p_a]:underline [&>p_a]:decoration-foreground/25 [&>p_a]:underline-offset-4 [&>p_a:hover]:decoration-foreground",
  "[&_:is(p,li)>code]:rounded-md [&_:is(p,li)>code]:bg-foreground/6 [&_:is(p,li)>code]:px-1.5 [&_:is(p,li)>code]:py-0.5 [&_:is(p,li)>code]:font-mono [&_:is(p,li)>code]:text-[0.9em]",
  "[&>pre]:overflow-x-auto [&>pre]:rounded-xl [&>pre]:bg-muted/70 [&>pre]:p-3.5 [&>pre]:font-mono [&>pre]:text-[13px] [&>pre]:leading-5 [&>pre]:ring-1 [&>pre]:ring-border/60",
  "[&>blockquote]:border-l-2 [&>blockquote]:border-foreground/15 [&>blockquote]:pl-4 [&>blockquote]:text-muted-foreground",
  "[&>table]:w-full [&>table]:text-[13px] [&>table_th]:border-b [&>table_th]:border-border [&>table_th]:py-2 [&>table_th]:pr-4 [&>table_th]:text-left [&>table_th]:font-medium [&>table_th]:text-muted-foreground",
  "[&>table_td]:border-b [&>table_td]:border-border/60 [&>table_td]:py-2 [&>table_td]:pr-4 [&>table_td]:tabular-nums [&>table_tr:last-child>td]:border-0"
)
const hidden =
  "opacity-0 transition-opacity duration-150 group-hover/message:opacity-100 group-focus-within/message:opacity-100 pointer-coarse:opacity-100 motion-reduce:transition-none"

export function ChatMessage({
  from,
  children,
  name,
  avatar,
  time,
  attachments,
  copyText,
  actions,
  onEdit,
  quiet = false,
  className,
  ...props
}: ChatMessageProps) {
  const [draft, setDraft] = React.useState<string>()
  if (from === "user") {
    const tools = copyText || actions || onEdit || time
    const save = () => {
      if (!draft?.trim()) return
      onEdit?.(draft.trim())
      setDraft(undefined)
    }
    if (draft !== undefined) {
      return (
        <div className={cn("w-full rounded-3xl bg-muted p-2 text-sm leading-6 ring-1 ring-border", className)} {...props}>
          <textarea
            autoFocus
            aria-label="Edit message"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onFocus={(event) => event.target.setSelectionRange(draft.length, draft.length)}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return
              if (event.key === "Escape") setDraft(undefined)
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault()
                save()
              }
            }}
            className="field-sizing-content block max-h-60 min-h-9 w-full resize-none bg-transparent px-2.5 py-1.5 outline-none"
          />
          <div className="flex justify-end gap-1.5 pt-1">
            <SwankButton variant="ghost" className="rounded-full" onClick={() => setDraft(undefined)}>
              Cancel
            </SwankButton>
            <SwankButton variant="primary" className="rounded-full" disabled={!draft.trim()} onClick={save}>
              Send
            </SwankButton>
          </div>
        </div>
      )
    }
    const bubble = (
      <div className={cn("w-fit max-w-[85%] rounded-3xl bg-muted px-4 py-2.5 text-sm leading-6 wrap-anywhere whitespace-pre-line", !tools && !attachments && ["ml-auto", className])} {...(!tools && !attachments && props)}>
        {children}
      </div>
    )
    if (!tools && !attachments) return bubble
    return (
      <div className={cn("group/message flex w-full flex-col items-end gap-1.5", className)} {...props}>
        {attachments && <div className="flex max-w-[85%] flex-wrap justify-end gap-2">{attachments}</div>}
        {bubble}
        {tools && (
          <div className={cn("-mt-0.5 -mb-2 flex items-center text-xs text-muted-foreground tabular-nums", hidden)}>
            {time && <span className="mr-1.5">{time}</span>}
            {onEdit && (
              <IconButton label="Edit" onClick={() => setDraft(copyText ?? (typeof children === "string" ? children : ""))}>
                <Pencil />
              </IconButton>
            )}
            {copyText && <CopyAction text={copyText} />}
            {actions}
          </div>
        )}
      </div>
    )
  }
  return (
    <div className={cn("group/message text-sm leading-6", className)} {...props}>
      {(name || avatar) && (
        <div className="mb-2 flex items-center gap-2 text-sm font-medium">
          {avatar}
          {name}
          {time && <span className="text-xs font-normal text-muted-foreground tabular-nums">{time}</span>}
        </div>
      )}
      {attachments && <div className="mb-3 flex flex-wrap gap-2">{attachments}</div>}
      <div className={cn("wrap-anywhere", prose)}>{children}</div>
      {(copyText || actions) && (
        <div className={cn("mt-2 -ml-2 flex items-center", quiet && hidden)}>
          {copyText && <CopyAction text={copyText} label="Copy answer" />}
          {actions}
        </div>
      )}
    </div>
  )
}
