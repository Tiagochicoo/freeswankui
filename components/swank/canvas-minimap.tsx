"use client"

import * as React from "react"

import { arrowStep, type CanvasRect, scaleOf, useCanvasDrag } from "@/components/swank/canvas-object"
import { type CanvasView, zoomAt } from "@/components/swank/infinite-canvas"
import { boundsOf } from "@/components/swank/selection-box"
import { cn } from "@/lib/utils"

export type CanvasMinimapProps = {
  label?: string
  /** Everything on the canvas. `color` is any CSS color, and `image` shows a small picture. */
  items: (CanvasRect & { id: string; color?: string; image?: string })[]
  view: CanvasView
  /** The size of the canvas on screen. */
  screen: { width: number; height: number }
  onViewChange?: (view: CanvasView) => void
  width?: number
  height?: number
  className?: string
}

export function CanvasMinimap({ label = "Map", items, view, screen, onViewChange, width = 180, height = 116, className }: CanvasMinimapProps) {
  const seen = { x: -view.x / view.zoom, y: -view.y / view.zoom, width: screen.width / view.zoom, height: screen.height / view.zoom }
  const [held, setHeld] = React.useState<CanvasRect | null>(null)
  // The map would slide under the pointer if it grew during a drag, so its edges stay put until the end.
  const all = held ?? boundsOf([...items, seen])!
  const pad = Math.max(all.width, all.height) * 0.04
  const zoom = Math.min(width / (all.width + pad * 2), height / (all.height + pad * 2))
  const left = all.x + all.width / 2 - width / zoom / 2
  const top = all.y + all.height / 2 - height / zoom / 2
  const id = React.useId()
  const start = React.useRef({ x: 0, y: 0 })
  const centerOn = (x: number, y: number) => onViewChange?.({ ...view, x: screen.width / 2 - x * view.zoom, y: screen.height / 2 - y * view.zoom })
  const drag = useCanvasDrag({
    onStart: (event) => {
      const area = event.currentTarget.getBoundingClientRect()
      const scale = scaleOf(event.currentTarget)
      const x = left + (event.clientX - area.left) / scale / zoom
      const y = top + (event.clientY - area.top) / scale / zoom
      const onWindow = x > seen.x && x < seen.x + seen.width && y > seen.y && y < seen.y + seen.height
      start.current = onWindow ? { x: seen.x + seen.width / 2, y: seen.y + seen.height / 2 } : { x, y }
      setHeld(all)
      if (!onWindow) centerOn(x, y)
    },
    onMove: (dx, dy) => centerOn(start.current.x + dx / zoom, start.current.y + dy / zoom),
    onEnd: () => setHeld(null),
  })
  return (
    <div
      role="group"
      aria-label={`${label}. Use the arrow keys to move the view, and plus or minus to zoom.`}
      tabIndex={0}
      {...drag}
      onKeyDown={(event) => {
        const step = arrowStep(event)
        const zooms = event.metaKey || event.ctrlKey ? 0 : event.key === "+" || event.key === "=" ? 1.25 : event.key === "-" ? 0.8 : 0
        if (!step && !zooms) return
        event.preventDefault()
        event.stopPropagation()
        if (!step) return onViewChange?.(zoomAt(view, view.zoom * zooms, screen.width / 2, screen.height / 2))
        const far = event.shiftKey ? 20 : 40
        onViewChange?.({ ...view, x: view.x - step[0] * far, y: view.y - step[1] * far })
      }}
      className={cn(
        "relative cursor-pointer touch-none overflow-hidden rounded-xl bg-popover/97 shadow-[0_1px_2px_rgb(0_0_0/0.08),0_10px_28px_-8px_rgb(0_0_0/0.28)] ring-1 ring-border outline-none backdrop-blur-md focus-visible:ring-2 focus-visible:ring-brand-500",
        className
      )}
      style={{ width, height }}
    >
      <svg aria-hidden width={width} height={height} viewBox={`${left} ${top} ${width / zoom} ${height / zoom}`} className="block">
        {items.map((item) =>
          item.image ? (
            <image
              key={item.id}
              href={item.image}
              x={item.x}
              y={item.y}
              width={item.width}
              height={item.height}
              preserveAspectRatio="xMidYMid slice"
            />
          ) : (
            <rect
              key={item.id}
              x={item.x}
              y={item.y}
              width={item.width}
              height={item.height}
              rx={Math.min(2.5 / zoom, item.width / 4, item.height / 4)}
              fill={item.color ?? "currentColor"}
              className={cn(!item.color && "text-foreground/25")}
            />
          )
        )}
        {/* Everything out of view is dimmed, so the window reads as light. */}
        <mask id={id} maskUnits="userSpaceOnUse" x={left} y={top} width={width / zoom} height={height / zoom}>
          <rect x={left} y={top} width={width / zoom} height={height / zoom} fill="white" />
          <rect {...seen} rx={5 / zoom} fill="black" />
        </mask>
        <rect x={left} y={top} width={width / zoom} height={height / zoom} mask={`url(#${id})`} className="fill-background/45" />
        <rect {...seen} rx={5 / zoom} strokeWidth={1.75 / zoom} className={cn("cursor-grab fill-brand-500/5 stroke-brand-500", held && "cursor-grabbing fill-brand-500/10")} />
      </svg>
    </div>
  )
}
