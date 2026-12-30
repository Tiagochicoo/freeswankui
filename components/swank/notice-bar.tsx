"use client"

import * as React from "react"
import { X } from "lucide-react"

import { type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type NoticeBarProps = {
  /** A short tag, such as "New". */
  tag?: React.ReactNode
  tone?: Tone
  children: React.ReactNode
  action?: React.ReactNode
  /** Leave it out when the notice must stay. */
  onClose?: () => void
  className?: string
}

export function NoticeBar({ tag, tone = "violet", children, action, onClose, className }: NoticeBarProps) {
  return (
    <div
      role="note"
      className={cn(
        "flex min-h-12 w-full items-center gap-x-3 gap-y-2 rounded-2xl bg-card px-3 py-2 text-[13px] shadow-xs ring-1 ring-border/70 max-sm:flex-wrap",
        className
      )}
    >
      {tag && (
        <span
          className={cn(
            "flex h-6 shrink-0 items-center gap-1.5 rounded-lg px-2 text-xs font-medium max-sm:mr-auto [&_svg]:size-3.5",
            tones[tone].soft
          )}
        >
          {tag}
        </span>
      )}
      <div className="min-w-0 flex-1 leading-5 max-sm:order-last max-sm:basis-full max-sm:px-1 max-sm:pb-1 text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground">
        {children}
      </div>
      {action}
      {onClose && (
        <SwankButton variant="ghost" size="icon-sm" aria-label="Close notice" onClick={onClose}>
          <X />
        </SwankButton>
      )}
    </div>
  )
}
