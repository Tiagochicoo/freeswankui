"use client"

import * as React from "react"
import { ChevronDown, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type Notice = { id: string; title: string; body: string; time?: string; icon?: React.ReactNode; action?: string }

export type NotificationStackProps = {
  notices: Notice[]
  onDismiss: (id: string) => void
  onAction?: (notice: Notice) => void
  /** Adds a button that clears everything while the stack is open. */
  onClear?: () => void
  /** Starts spread out. */
  defaultOpen?: boolean
  className?: string
}

const gap = 8
const peek = 10

/** A pile of cards that spreads into a list. */
export function NotificationStack({ notices, onDismiss, onAction, onClear, defaultOpen = false, className }: NotificationStackProps) {
  const list = React.useRef<HTMLUListElement>(null)
  const [spread, setSpread] = React.useState(defaultOpen)
  const [heights, setHeights] = React.useState<Record<string, number>>({})
  const open = spread && notices.length > 1
  const ids = notices.map((notice) => notice.id).join()
  React.useLayoutEffect(() => {
    const measure = () =>
      setHeights(Object.fromEntries([...(list.current?.querySelectorAll<HTMLElement>("[data-notice]") ?? [])].map((node) => [node.dataset.notice, node.offsetHeight])))
    measure()
    const observer = new ResizeObserver(measure)
    list.current?.querySelectorAll("[data-notice]").forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [ids])
  const tall = (notice?: Notice) => (notice && heights[notice.id]) || 72
  const front = tall(notices[0])
  const total = notices.reduce((sum, notice) => sum + tall(notice) + gap, -gap)
  const behind = Math.min(2, notices.length - 1)
  if (notices.length === 0)
    return (
      <p role="status" className={cn("w-full max-w-sm py-8 text-center text-[13px] text-muted-foreground", className)}>
        Nothing new right now.
      </p>
    )
  return (
    <div role="region" aria-label={`${notices.length} notifications`} className={cn("w-full max-w-sm text-[13px]", className)}>
      <ul
        ref={list}
        className="relative transition-[height] duration-350 ease-[cubic-bezier(0.2,1.05,0.4,1)] motion-reduce:transition-none"
        style={{ height: open ? total : front + behind * peek }}
      >
        {notices.map((notice, i) => {
          const top = notices.slice(0, i).reduce((sum, item) => sum + tall(item) + gap, 0)
          const hidden = !open && i > 0
          return (
            <li
              key={notice.id}
              inert={hidden}
              className="absolute inset-x-0 top-0 origin-bottom overflow-hidden rounded-2xl bg-card shadow-[0_1px_2px_rgb(0_0_0/0.05),0_8px_20px_-8px_rgb(0_0_0/0.14)] ring-1 ring-foreground/8 transition-all duration-350 ease-[cubic-bezier(0.2,1.05,0.4,1)] motion-reduce:transition-none dark:shadow-[0_8px_20px_-6px_rgb(0_0_0/0.6)] dark:inset-shadow-[0_1px_0_rgb(255_255_255/0.05)] starting:opacity-0"
              style={{
                height: open ? tall(notice) : front,
                opacity: !open && i > 2 ? 0 : 1,
                transform: open ? `translateY(${top}px)` : `translateY(${Math.min(i, 2) * peek}px) scale(${1 - Math.min(i, 3) * 0.05})`,
                zIndex: notices.length - i,
              }}
            >
              <article data-notice={notice.id} className={cn("flex gap-3 p-3.5 pr-2.5 transition-opacity duration-200", hidden && "opacity-0")}>
                {notice.icon && (
                  <span
                    aria-hidden
                    className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-background bg-linear-to-b from-foreground/0 to-foreground/5 shadow-[0_1px_2px_rgb(0_0_0/0.07)] ring-1 ring-foreground/9 dark:from-white/12 dark:to-white/5 [&_svg]:size-4"
                  >
                    {notice.icon}
                  </span>
                )}
                <div className="min-w-0 flex-1 leading-[1.125rem]">
                  <p className="flex items-baseline gap-2">
                    <span className="truncate font-semibold">{notice.title}</span>
                    {notice.time && <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{notice.time}</span>}
                  </p>
                  <p className="mt-0.5 text-pretty text-muted-foreground">{notice.body}</p>
                  {notice.action && (
                    <SwankButton size="sm" className="mt-2.5" onClick={() => onAction?.(notice)}>
                      {notice.action}
                    </SwankButton>
                  )}
                </div>
                <SwankButton variant="ghost" size="icon-sm" aria-label={`Dismiss ${notice.title}`} className="-mt-1" onClick={() => onDismiss(notice.id)}>
                  <X />
                </SwankButton>
              </article>
            </li>
          )
        })}
      </ul>
      {notices.length > 1 && (
        <div className="mt-2.5 flex justify-center gap-1">
          <SwankButton variant="ghost" size="sm" aria-expanded={open} onClick={() => setSpread(!open)}>
            {open ? "Show less" : `${notices.length - 1} more`}
            <ChevronDown aria-hidden className={cn("transition-[rotate] duration-200 motion-reduce:transition-none", open && "rotate-180")} />
          </SwankButton>
          {open && onClear && (
            <SwankButton variant="ghost" size="sm" onClick={onClear}>
              Clear all
            </SwankButton>
          )}
        </div>
      )}
    </div>
  )
}
