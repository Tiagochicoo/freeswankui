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

export function ReorderQueue({ label, items, onReorder, lockedIcon, className }: ReorderQueueProps) {
  const [drag, setDrag] = React.useState<string>()
  const [over, setOver] = React.useState<string>()
  const [said, setSaid] = React.useState("")
  const move = (id: string, to: number) => {
    const target = Math.max(items.filter((item) => item.locked).length, Math.min(items.length - 1, to))
    const ids = items.map((item) => item.id).filter((other) => other !== id)
    ids.splice(target, 0, id)
    onReorder(ids)
    setSaid(`${items.find((item) => item.id === id)?.label} is now number ${target + 1}`)
  }
  return (
    <>
      <ol aria-label={label} className={cn("w-full text-[13px]", className)}>
        {items.map((item, i) => (
          <li
            key={item.id}
            draggable={!item.locked}
            onDragStart={() => setDrag(item.id)}
            onDragOver={(event) => {
              event.preventDefault()
              setOver(item.id)
            }}
            onDrop={() => drag && !item.locked && move(drag, i)}
            onDragEnd={() => {
              setDrag(undefined)
              setOver(undefined)
            }}
            className={cn(
              "relative flex items-center gap-3 rounded-xl py-2 pr-1 pl-2",
              !item.locked && "cursor-grab active:cursor-grabbing",
              drag === item.id && "opacity-40",
              drag && over === item.id && drag !== item.id && !item.locked && "bg-blue-500/10"
            )}
          >
            {i < items.length - 1 && <span aria-hidden className="absolute top-9 -bottom-2 left-[19px] w-0.5 bg-blue-500/30" />}
            <span
              aria-hidden
              className={cn(
                "z-[1] flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-medium tabular-nums [&_svg]:size-3",
                item.locked ? "bg-blue-600 text-white dark:bg-blue-500" : "bg-card ring-2 ring-blue-500/40"
              )}
            >
              {item.locked && lockedIcon ? lockedIcon : i + 1}
            </span>
            <span className="min-w-0 flex-1 leading-4">
              <span className="block truncate font-medium">{item.label}</span>
              {item.detail && <span className="block truncate text-xs text-muted-foreground">{item.detail}</span>}
            </span>
            {item.note && <span className="text-xs text-muted-foreground tabular-nums">{item.note}</span>}
            {item.locked ? (
              <span className="w-6" />
            ) : (
              <button
                type="button"
                aria-label={`Move ${item.label}. Use the up and down arrow keys.`}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return
                  event.preventDefault()
                  move(item.id, i + (event.key === "ArrowUp" ? -1 : 1))
                }}
                className="flex size-6 cursor-[inherit] items-center justify-center rounded-md text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                <GripVertical aria-hidden className="size-3.5" />
              </button>
            )}
          </li>
        ))}
      </ol>
      <span role="status" className="sr-only">
        {said}
      </span>
    </>
  )
}
