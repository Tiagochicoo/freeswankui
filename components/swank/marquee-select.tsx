"use client"

import * as React from "react"

import { type CanvasRect, scaleOf } from "@/components/swank/canvas-object"
import { type CanvasView } from "@/components/swank/infinite-canvas"
import { cn } from "@/lib/utils"

export type MarqueeSelectProps = {
  label?: string
  items: (CanvasRect & { id: string })[]
  selected: string[]
  onSelectedChange: (ids: string[]) => void
  /** "touch" takes anything the box meets, "cover" only what fits inside it. */
  mode?: "touch" | "cover"
  /** The pan and zoom of the canvas, when this layer sits on top of one. */
  view?: CanvasView
  children?: React.ReactNode
  className?: string
}

export function MarqueeSelect({
  label = "Canvas",
  items,
  selected,
  onSelectedChange,
  mode = "touch",
  view = { x: 0, y: 0, zoom: 1 },
  children,
  className,
}: MarqueeSelectProps) {
  const [box, setBox] = React.useState<CanvasRect | null>(null)
  const start = React.useRef<{ x: number; y: number; scale: number; keep: string[] } | null>(null)
  const point = (event: React.PointerEvent<HTMLElement>, scale: number) => {
    const area = event.currentTarget.getBoundingClientRect()
    return { x: (event.clientX - area.left) / scale, y: (event.clientY - area.top) / scale }
  }
  const inside = (rect: CanvasRect) => {
    const [left, top] = [(rect.x - view.x) / view.zoom, (rect.y - view.y) / view.zoom]
    const [right, bottom] = [left + rect.width / view.zoom, top + rect.height / view.zoom]
    return items
      .filter((item) =>
        mode === "cover"
          ? item.x >= left && item.y >= top && item.x + item.width <= right && item.y + item.height <= bottom
          : item.x < right && item.y < bottom && item.x + item.width > left && item.y + item.height > top
      )
      .map((item) => item.id)
  }
  const stop = () => {
    start.current = null
    setBox(null)
  }
  return (
    <div
      role="group"
      aria-label={label}
      tabIndex={0}
      onPointerDown={(event) => {
        if (event.target !== event.currentTarget || start.current || event.button !== 0) return
        event.stopPropagation()
        event.currentTarget.setPointerCapture(event.pointerId)
        const scale = scaleOf(event.currentTarget)
        start.current = { ...point(event, scale), scale, keep: event.shiftKey ? selected : [] }
        if (!event.shiftKey) onSelectedChange([])
      }}
      onPointerMove={(event) => {
        const from = start.current
        if (!from) return
        const at = point(event, from.scale)
        const next = { x: Math.min(from.x, at.x), y: Math.min(from.y, at.y), width: Math.abs(at.x - from.x), height: Math.abs(at.y - from.y) }
        if (!box && next.width + next.height < 5) return
        setBox(next)
        onSelectedChange([...new Set([...from.keep, ...inside(next)])])
      }}
      onPointerUp={stop}
      onPointerCancel={stop}
      onKeyDown={(event) => {
        if ((event.target as Element).closest("input, textarea, [contenteditable=true]")) return
        if (event.key === "Escape") onSelectedChange([])
        else if (event.key.toLowerCase() === "a" && (event.metaKey || event.ctrlKey)) onSelectedChange(items.map((item) => item.id))
        else return
        event.preventDefault()
      }}
      className={cn("absolute inset-0 touch-none outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-inset", className)}
    >
      {children}
      {box && (
        <span
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 z-20 rounded-[3px] bg-brand-500/10 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)] ring-1 ring-brand-500"
          style={{ width: box.width, height: box.height, transform: `translate(${box.x}px, ${box.y}px)` }}
        >
          {selected.length > 0 && (
            <span className="absolute right-0 bottom-0 flex h-5 min-w-5 translate-1/2 items-center justify-center rounded-full bg-brand-600 px-1.5 text-[11px] font-medium text-white tabular-nums shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_1px_3px_rgb(0_0_0/0.3)]">
              {selected.length}
            </span>
          )}
        </span>
      )}
      <span role="status" className="sr-only">
        {selected.length ? `${selected.length} selected` : ""}
      </span>
    </div>
  )
}
