"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type ChatMessageProps = {
  from: "user" | "assistant"
  children: React.ReactNode
  /** Plain text for the copy button. Leave it out to hide the button. */
  copyText?: string
  className?: string
}

export function ChatMessage({ from, children, copyText, className }: ChatMessageProps) {
  const [copied, setCopied] = React.useState(false)
  if (from === "user") {
    return <div className={cn("ml-auto w-fit max-w-[85%] rounded-2xl bg-muted px-3.5 py-2 text-sm leading-6", className)}>{children}</div>
  }
  return (
    <div className={cn("text-sm leading-6", className)}>
      <div className="space-y-4">{children}</div>
      {copyText && (
        <SwankButton
          variant="ghost"
          size="icon-sm"
          aria-label={copied ? "Copied" : "Copy answer"}
          className="mt-2 -ml-1.5"
          onClick={async () => {
            await navigator.clipboard.writeText(copyText)
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
          }}
        >
          {copied ? <Check /> : <Copy />}
        </SwankButton>
      )}
    </div>
  )
}
