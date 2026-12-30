"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { arrowStep, scaleOf, useCanvasDrag } from "@/components/swank/canvas-object"
import { CommentThread, type ThreadComment } from "@/components/swank/comment-thread"
import { cn } from "@/lib/utils"

export type CommentPinProps = {
  x: number
  y: number
  /** The first one starts the thread. */
  comments: ThreadComment[]
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onReply?: (text: string) => void
  /** Adds a button that marks the thread as done. */
  onResolve?: () => void
  onMove?: (x: number, y: number) => void
  resolved?: boolean
  /** Which way the thread opens. */
  side?: "left" | "right"
  /** The zoom of the canvas around it. Keeps the pin at one size. */
  zoom?: number
}

export function CommentPin({
  x,
  y,
  comments,
  open = false,
  onOpenChange,
  onReply,
  onResolve,
  onMove,
  resolved,
  side = "right",
  zoom = 1,
}: CommentPinProps) {
  const from = React.useRef({ x, y })
  const pin = React.useRef<HTMLButtonElement>(null)
  const dragged = React.useRef(false)
  const drag = useCanvasDrag({
    ownScale: 1 / zoom,
    onStart: () => {
      from.current = { x, y }
      dragged.current = false
    },
    onMove: (dx, dy) => {
      dragged.current = true
      onMove?.(Math.round(from.current.x + dx), Math.round(from.current.y + dy))
    },
  })
  // Slides the thread back into the board when it would be cut off, and opens it upward near the bottom.
  const thread = React.useRef<HTMLDivElement>(null)
  const [nudge, setNudge] = React.useState({ x: 0, up: false })
  React.useLayoutEffect(() => {
    if (!open || !thread.current) return
    let board = thread.current.parentElement
    while (board && getComputedStyle(board).overflowX === "visible") board = board.parentElement
    if (!board) return
    const scale = scaleOf(thread.current.parentElement!)
    const [area, spot] = [board.getBoundingClientRect(), pin.current!.getBoundingClientRect()]
    const wide = thread.current.offsetWidth * scale
    const tall = thread.current.offsetHeight * scale
    const left = side === "right" ? spot.left : spot.left - wide
    const room = Math.max(area.left + 8, Math.min(area.right - 8 - wide, left))
    const up = spot.bottom + tall + 12 > area.bottom && spot.top - tall - 8 > area.top
    const x = Math.round((room - left) / scale)
    setNudge((old) => (old.x === x && old.up === up ? old : { x, up }))
  }, [open, x, y, zoom, side, comments.length])
  const [first] = comments
  const people = [...new Set(comments.map((comment) => comment.author))]
  return (
    <div
      className={cn("absolute top-0 left-0 z-20 origin-top-left text-[13px]", open && "z-30")}
      style={{ transform: `translate(${x}px, ${y}px) scale(${1 / zoom})` }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return
        event.stopPropagation()
        onOpenChange?.(false)
        pin.current?.focus()
      }}
    >
      <button
        ref={pin}
        type="button"
        aria-expanded={open}
        aria-label={`${resolved ? "Resolved comment" : "Comment"} by ${first.author}, ${comments.length} ${comments.length === 1 ? "message" : "messages"}`}
        {...drag}
        onClick={() => {
          if (!dragged.current) onOpenChange?.(!open)
          dragged.current = false
        }}
        onKeyDown={(event) => {
          const step = arrowStep(event)
          if (!step || !onMove) return
          event.preventDefault()
          event.stopPropagation()
          onMove(x + step[0], y + step[1])
        }}
        className={cn(
          "group absolute bottom-0 left-0 flex max-w-60 touch-none items-center rounded-full rounded-bl-[min(4px,var(--radius,4px))] bg-popover p-1 text-left text-popover-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_1px_2px_rgb(0_0_0/0.14),0_8px_18px_-5px_rgb(0_0_0/0.35)] ring-1 ring-border transition-[box-shadow,scale,opacity] duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] outline-none origin-bottom-left after:absolute after:-inset-1 hover:scale-106 focus-visible:ring-2 focus-visible:ring-brand-500 active:scale-110 motion-reduce:transition-none starting:scale-50 starting:opacity-0",
          onMove && "active:cursor-grabbing",
          open && "ring-2 ring-brand-500",
          resolved && !open && "scale-90"
        )}
      >
        {resolved ? (
          <span className="flex size-6 items-center justify-center rounded-full bg-linear-to-b from-emerald-500 to-emerald-700 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]">
            <Check aria-hidden className="size-3.5" />
          </span>
        ) : (
          <span aria-hidden className="flex -space-x-1.5">
            {people.slice(0, 2).map((name) => (
              <SwankAvatar key={name} name={name} className="ring-2 ring-popover" />
            ))}
          </span>
        )}
        {!open && !resolved && comments.length > 1 && (
          <span
            aria-hidden
            className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-semibold text-white tabular-nums ring-2 ring-popover"
          >
            {comments.length}
          </span>
        )}
        {!open && (
          <span
            aria-hidden
            className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-200 group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] motion-reduce:transition-none"
          >
            <span className="overflow-hidden">
              <span className="block w-40 truncate px-2 text-xs">{first.body}</span>
            </span>
          </span>
        )}
      </button>
      {open && (
        <div
          ref={thread}
          data-no-drag=""
          onPointerDown={(event) => event.stopPropagation()}
          style={{ marginLeft: nudge.x, marginRight: -nudge.x }}
          className={cn("absolute w-72 cursor-auto transition-[scale,opacity] duration-200 ease-[cubic-bezier(0.3,1.3,0.5,1)] select-text motion-reduce:transition-none starting:scale-95 starting:opacity-0", nudge.up ? "bottom-10" : "top-2", side === "right" ? "left-0 origin-top-left" : "right-0 origin-top-right")}
        >
          <CommentThread comments={comments} onReply={onReply} className="bg-popover shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_1px_2px_rgb(0_0_0/0.08),0_12px_32px_-10px_rgb(0_0_0/0.3)]" />
          {onResolve && (
            <SwankButton
              variant="ghost"
              size="icon-sm"
              aria-label={resolved ? "Open again" : "Mark as resolved"}
              onClick={onResolve}
              className="absolute top-2.5 right-2.5"
            >
              <Check className={cn(resolved && "text-emerald-600 dark:text-emerald-400")} />
            </SwankButton>
          )}
        </div>
      )}
    </div>
  )
}
