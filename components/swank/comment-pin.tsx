"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { arrowStep, useCanvasDrag } from "@/components/swank/canvas-object"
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
          "group absolute bottom-0 left-0 flex max-w-60 touch-none items-center rounded-full rounded-bl-[3px] bg-popover p-1 text-left text-popover-foreground shadow-lg ring-1 ring-border transition-shadow outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
          open && "ring-2 ring-blue-500",
          resolved && !open && "opacity-60"
        )}
      >
        {resolved ? (
          <span className="flex size-6 items-center justify-center rounded-full bg-emerald-600 text-white">
            <Check aria-hidden className="size-3.5" />
          </span>
        ) : (
          <span aria-hidden className="flex -space-x-1.5">
            {people.slice(0, 2).map((name) => (
              <SwankAvatar key={name} name={name} className="ring-2 ring-popover" />
            ))}
          </span>
        )}
        {!open && (
          <span
            aria-hidden
            className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-200 group-hover:grid-cols-[1fr] motion-reduce:transition-none"
          >
            <span className="overflow-hidden">
              <span className="block w-40 truncate px-2 text-xs">{first.body}</span>
            </span>
          </span>
        )}
      </button>
      {open && (
        <div
          data-no-drag=""
          onPointerDown={(event) => event.stopPropagation()}
          className={cn("absolute top-1.5 w-72 cursor-auto select-text", side === "right" ? "left-0" : "right-0")}
        >
          <CommentThread comments={comments} onReply={onReply} className="bg-popover shadow-lg" />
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
