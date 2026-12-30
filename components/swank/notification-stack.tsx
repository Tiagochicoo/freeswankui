"use client"

import * as React from "react"
import { X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type Notice = { id: string; title: string; body: string; time?: string; icon?: React.ReactNode; action?: string }

export function NotificationStack({
  notices,
  onDismiss,
  onAction,
  className,
}: {
  notices: Notice[]
  onDismiss: (id: string) => void
  onAction?: (notice: Notice) => void
  className?: string
}) {
  return (
    <div role="region" aria-label={`${notices.length} notifications`} className={cn("relative grid w-full max-w-sm pb-5 text-[13px]", className)}>
      {notices.slice(0, 3).map((notice, i) => (
        <article
          key={notice.id}
          inert={i > 0}
          className="col-start-1 row-start-1 flex gap-3 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border/70 transition-all duration-300 starting:opacity-0 motion-reduce:transition-none"
          style={{ transform: `translateY(${i * 10}px) scale(${1 - i * 0.05})`, transformOrigin: "bottom", zIndex: 3 - i }}
        >
          <div className={cn("flex min-w-0 flex-1 gap-3 transition-opacity", i > 0 && "opacity-0")}>
            {notice.icon && (
              <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted [&_svg]:size-4">
                {notice.icon}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="flex gap-2 font-semibold">
                {notice.title}
                <span className="font-normal text-muted-foreground">{notice.time}</span>
              </p>
              <p className="text-muted-foreground">{notice.body}</p>
              {notice.action && (
                <SwankButton size="sm" className="mt-3" onClick={() => onAction?.(notice)}>
                  {notice.action}
                </SwankButton>
              )}
            </div>
            <SwankButton
              variant="ghost"
              size="icon-sm"
              aria-label={`Dismiss ${notice.title}`}
              className="-mt-1 -mr-1.5"
              onClick={() => onDismiss(notice.id)}
            >
              <X />
            </SwankButton>
          </div>
        </article>
      ))}
      {notices.length === 0 && (
        <p role="status" className="py-8 text-center text-muted-foreground">
          Nothing new right now.
        </p>
      )}
    </div>
  )
}
