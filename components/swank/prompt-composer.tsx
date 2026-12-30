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
  className?: string
}

/** Enter sends, Shift+Enter adds a line, and the field grows with its text. */
export function PromptComposer({ onSend, busy = false, onStop, placeholder = "Send a message", tools, className }: PromptComposerProps) {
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
      className={cn("rounded-2xl bg-card p-2 shadow-xs ring-1 ring-border transition-shadow focus-within:ring-2 focus-within:ring-ring/60", className)}
    >
      <textarea
        rows={1}
        value={text}
        aria-label={placeholder}
        placeholder={placeholder}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return
          event.preventDefault()
          send()
        }}
        className="field-sizing-content block max-h-48 min-h-9 w-full resize-none bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground"
      />
      <div className="flex items-center gap-1 pt-1">
        {tools}
        {busy && onStop ? (
          <SwankButton variant="primary" size="icon" aria-label="Stop" onClick={onStop} className="ml-auto rounded-full">
            <Square className="fill-current" />
          </SwankButton>
        ) : (
          <SwankButton type="submit" variant="primary" size="icon" aria-label="Send" disabled={!text.trim() || busy} className="ml-auto rounded-full">
            <ArrowUp />
          </SwankButton>
        )}
      </div>
    </form>
  )
}
