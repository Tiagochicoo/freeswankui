"use client"

import * as React from "react"
import { GripVertical } from "lucide-react"

import { cn } from "@/lib/utils"

export type QueueItem = { id: string; label: string; detail?: string; note?: string; /** It is happening now and can not move. */ locked?: boolean }

export type ReorderQueueProps = {
  label: string
  items: QueueItem[]
  /** Called with the ids in their new order. */
  onReorder: (ids: string[]) => void
  /** Replaces the number of the locked item. */
  lockedIcon?: React.ReactNode
  className?: string
}

type Drag = { id: string; from: number; to: number; y: number; tops: number[]; heights: number[] }

/** Drag a row with a mouse or its handle with a finger, or use the arrow keys on the handle. */
export function ReorderQueue({ label, items, onReorder, lockedIcon, className }: ReorderQueueProps) {
  const [drag, setDrag] = React.useState<Drag>()
  const [said, setSaid] = React.useState("")
  const list = React.useRef<HTMLOListElement>(null)
  const start = React.useRef(0)
  const first = items.filter((item) => item.locked).length
  const move = (id: string, to: number) => {
    const target = Math.max(first, Math.min(items.length - 1, to))
    const ids = items.map((item) => item.id).filter((other) => other !== id)
    ids.splice(target, 0, id)
    if (ids.some((other, i) => other !== items[i].id)) onReorder(ids)
    setSaid(`${items.find((item) => item.id === id)?.label} is now number ${target + 1}`)
  }
  const grab = (event: React.PointerEvent<HTMLElement>, id: string, from: number) => {
    // A finger on the row scrolls the page, so touch needs the handle.
    if (event.button || (event.pointerType === "touch" && !(event.target as HTMLElement).closest("button"))) return
    const rows = [...list.current!.children] as HTMLElement[]
    event.currentTarget.setPointerCapture(event.pointerId)
    start.current = event.clientY
    setDrag({ id, from, to: from, y: 0, tops: rows.map((row) => row.offsetTop), heights: rows.map((row) => row.offsetHeight) })
  }
  const pull = (event: React.PointerEvent) => {
    if (!drag) return
    const { from, tops, heights } = drag
    const last = tops.length - 1
    const y = Math.max(tops[first] - tops[from], Math.min(tops[last] + heights[last] - tops[from] - heights[from], event.clientY - start.current))
    const middle = tops[from] + heights[from] / 2 + y
    let to = first
    for (let i = first; i <= last; i++) if (middle > tops[i]) to = i
    setDrag({ ...drag, y, to })
  }
  const shift = (i: number) => {
    if (!drag || items[i].locked) return 0
    if (i === drag.from) return drag.y
    if (i > drag.from && i <= drag.to) return -drag.heights[drag.from]
    if (i < drag.from && i >= drag.to) return drag.heights[drag.from]
    return 0
  }
  // The number each row would have if it were dropped now.
  const place = (i: number) => {
    if (!drag) return i
    if (i === drag.from) return drag.to
    const by = shift(i)
    return by < 0 ? i - 1 : by > 0 ? i + 1 : i
  }
  return (
    <>
      <ol ref={list} aria-label={label} className={cn("relative w-full text-[13px]", className)}>
        {items.map((item, i) => {
          const held = drag?.id === item.id
          return (
            <li
              key={item.id}
              onPointerDown={item.locked ? undefined : (event) => grab(event, item.id, i)}
              onPointerMove={held ? pull : undefined}
              onPointerUp={
                held
                  ? () => {
                      if (drag.to !== drag.from) move(drag.id, drag.to)
                      setDrag(undefined)
                    }
                  : undefined
              }
              onPointerCancel={held ? () => setDrag(undefined) : undefined}
              style={drag ? { transform: `translateY(${shift(i)}px)` } : undefined}
              className={cn(
                "relative flex items-center gap-3 rounded-xl py-2 pr-1 pl-2 select-none",
                !item.locked && "cursor-grab hover:bg-muted/50",
                drag && !held && "transition-transform duration-200 motion-reduce:transition-none",
                held && "z-10 cursor-grabbing bg-popover shadow-lg ring-1 ring-border hover:bg-popover"
              )}
            >
              {i < items.length - 1 && !drag && <span aria-hidden className="absolute top-9 -bottom-2 left-[19px] w-0.5 bg-brand-500/30" />}
              <span
                aria-hidden
                className={cn(
                  "z-[1] flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-medium tabular-nums [&_svg]:size-3",
                  item.locked ? "bg-brand-600 text-white dark:bg-brand-500" : "bg-card ring-2 ring-brand-500/40"
                )}
              >
                {item.locked && lockedIcon ? lockedIcon : place(i) + 1}
              </span>
              <span className="min-w-0 flex-1 leading-4">
                <span className="block truncate font-medium">{item.label}</span>
                {item.detail && <span className="block truncate text-xs text-muted-foreground">{item.detail}</span>}
              </span>
              {item.note && <span className="text-xs whitespace-nowrap text-muted-foreground tabular-nums">{item.note}</span>}
              {item.locked ? (
                <span className="w-7" />
              ) : (
                <button
                  type="button"
                  aria-label={`Move ${item.label}. Use the up and down arrow keys.`}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return
                    event.preventDefault()
                    move(item.id, i + (event.key === "ArrowUp" ? -1 : 1))
                  }}
                  className="flex h-8 w-7 cursor-[inherit] touch-none items-center justify-center rounded-md text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <GripVertical aria-hidden className="size-3.5" />
                </button>
              )}
            </li>
          )
        })}
      </ol>
      <span role="status" className="sr-only">
        {said}
      </span>
    </>
  )
}
