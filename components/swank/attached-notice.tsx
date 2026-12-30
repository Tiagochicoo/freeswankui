"use client"

import * as React from "react"
import { X } from "lucide-react"

import { type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type AttachedNoticeProps = {
  icon?: React.ReactNode
  message: React.ReactNode
  action?: { label: string; onClick: () => void }
  onClose?: () => void
  tone?: Tone
  /** The card it sits behind. */
  children: React.ReactNode
  className?: string
}

export function AttachedNotice({ icon, message, action, onClose, tone = "gray", children, className }: AttachedNoticeProps) {
  return (
    <div className={cn("w-full rounded-3xl", tones[tone].soft, className)}>
      <div role="note" className="flex min-h-9 items-center gap-2 py-1 pr-2 pl-3.5 text-[13px]">
        {icon && (
          <span aria-hidden className="shrink-0 [&_svg]:size-4">
            {icon}
          </span>
        )}
        <p className="min-w-0 flex-1 leading-5">
          {message}{" "}
          {action && (
            <button
              type="button"
              onClick={action.onClick}
              className="rounded font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              {action.label}
            </button>
          )}
        </p>
        {onClose && (
          <SwankButton variant="ghost" size="icon-sm" className="size-6" aria-label="Close notice" onClick={onClose}>
            <X />
          </SwankButton>
        )}
      </div>
      {children}
    </div>
  )
}
