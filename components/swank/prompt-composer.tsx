"use client"

import * as React from "react"
import { ArrowUp, Square } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type PromptComposerProps = {
  onSend: (text: string) => void
  /** While true, the send button becomes a stop button. */
  busy?: boolean
  onStop?: () => void
  placeholder?: string
  /** Buttons on the left of the bottom row. */
  tools?: React.ReactNode
  /** Sits before the send button, such as a model picker. */
  trailing?: React.ReactNode
  /** Chips above the text, such as attached files. */
  attachments?: React.ReactNode
  /** A quiet tray attached under the box. */
  footer?: React.ReactNode
  /** Rows to start with. */
  rows?: number
  className?: string
}

/** Enter sends, Shift+Enter adds a line, and the field grows with its text. */
export function PromptComposer({
  onSend,
  busy = false,
  onStop,
  placeholder = "Send a message",
  tools,
  trailing,
  attachments,
  footer,
  rows = 1,
  className,
}: PromptComposerProps) {
  const [text, setText] = React.useState("")
  const send = () => {
    const value = text.trim()
    if (!value || busy) return
    onSend(value)
    setText("")
  }
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
      className={cn(
        "rounded-[20px] bg-muted/60 shadow-sm ring-1 ring-border/80 transition-shadow focus-within:shadow-md focus-within:ring-ring/70 dark:shadow-none",
        className
      )}
    >
      <div className={cn("rounded-[20px] bg-card p-2", footer && "shadow-xs ring-1 ring-border/60")}>
        {attachments && <div className="flex flex-wrap gap-1.5 px-1 pt-1 pb-1.5">{attachments}</div>}
        <textarea
          rows={rows}
          value={text}
          aria-label={placeholder}
          placeholder={placeholder}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return
            event.preventDefault()
            send()
          }}
          style={{ minHeight: `${rows * 1.25 + 0.75}rem` }}
          className="field-sizing-content block max-h-48 w-full resize-none bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground"
        />
        <div className="flex items-center gap-1 pt-1">
          {tools}
          <div className="ml-auto flex items-center gap-1">
            {trailing}
            {busy && onStop ? (
              <SwankButton variant="primary" size="icon" aria-label="Stop" onClick={onStop} className="rounded-full">
                <Square className="fill-current" />
              </SwankButton>
            ) : (
              <SwankButton type="submit" variant="primary" size="icon" aria-label="Send" disabled={!text.trim() || busy} className="rounded-full">
                <ArrowUp />
              </SwankButton>
            )}
          </div>
        </div>
      </div>
      {footer && <div className="flex items-center gap-2 px-3.5 py-2 text-xs text-muted-foreground">{footer}</div>}
    </form>
  )
}
