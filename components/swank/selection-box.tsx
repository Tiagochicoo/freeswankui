"use client"

import * as React from "react"
import { RotateCw } from "lucide-react"

import { arrowStep, type CanvasRect, useCanvasDrag } from "@/components/swank/canvas-object"
import { cn } from "@/lib/utils"

/** The smallest box around several boxes. */
export function boundsOf(rects: CanvasRect[]): CanvasRect | undefined {
  if (!rects.length) return undefined
  const x = Math.min(...rects.map((rect) => rect.x))
  const y = Math.min(...rects.map((rect) => rect.y))
  return {
    x,
    y,
    width: Math.max(...rects.map((rect) => rect.x + rect.width)) - x,
    height: Math.max(...rects.map((rect) => rect.y + rect.height)) - y,
  }
}

export type SelectionBoxProps = {
  rect: CanvasRect
  /** Leave out for a plain outline. */
  onResize?: (rect: CanvasRect) => void
  /** Degrees. */
  angle?: number
  /** Adds a handle for turning. Shift snaps to 15 degrees. */
  onRotate?: (angle: number) => void
  /** The zoom of the canvas around it. Keeps the handles at one size. */
  zoom?: number
  minSize?: number
  /** Replaces the width and height under the box. */
  label?: React.ReactNode
  className?: string
}

const handles = [
  { name: "top left", h: -1, v: -1, cursor: "cursor-nwse-resize" },
  { name: "top right", h: 1, v: -1, cursor: "cursor-nesw-resize" },
  { name: "bottom right", h: 1, v: 1, cursor: "cursor-nwse-resize" },
  { name: "bottom left", h: -1, v: 1, cursor: "cursor-nesw-resize" },
  { name: "top", h: 0, v: -1, cursor: "cursor-ns-resize" },
  { name: "right", h: 1, v: 0, cursor: "cursor-ew-resize" },
  { name: "bottom", h: 0, v: 1, cursor: "cursor-ns-resize" },
  { name: "left", h: -1, v: 0, cursor: "cursor-ew-resize" },
]
type Handle = (typeof handles)[number]

/** Resizes from one handle and keeps the opposite side still, also when the box is turned. */
function resize(rect: CanvasRect, handle: Handle, dx: number, dy: number, angle: number, minSize: number, keepShape: boolean): CanvasRect {
  const turn = (angle * Math.PI) / 180
  const localX = dx * Math.cos(turn) + dy * Math.sin(turn)
  const localY = dy * Math.cos(turn) - dx * Math.sin(turn)
  let width = Math.max(minSize, rect.width + handle.h * localX)
  let height = Math.max(minSize, rect.height + handle.v * localY)
  if (keepShape && handle.h && handle.v) {
    const grow = Math.max(width / rect.width, height / rect.height)
    width = rect.width * grow
    height = rect.height * grow
  }
  const [moveX, moveY] = [((width - rect.width) / 2) * handle.h, ((height - rect.height) / 2) * handle.v]
  const middleX = rect.x + rect.width / 2 + moveX * Math.cos(turn) - moveY * Math.sin(turn)
  const middleY = rect.y + rect.height / 2 + moveX * Math.sin(turn) + moveY * Math.cos(turn)
  return { x: Math.round(middleX - width / 2), y: Math.round(middleY - height / 2), width: Math.round(width), height: Math.round(height) }
}

function ResizeHandle({
  handle,
  box,
}: {
  handle: Handle
  box: Required<Pick<SelectionBoxProps, "rect" | "onResize" | "angle" | "minSize" | "zoom">>
}) {
  const { rect, onResize, angle, minSize, zoom } = box
  const from = React.useRef(rect)
  const drag = useCanvasDrag({
    ownScale: 1 / zoom,
    onStart: () => {
      from.current = rect
    },
    onMove: (dx, dy, event) => onResize(resize(from.current, handle, dx, dy, angle, minSize, event.shiftKey)),
  })
  const corner = handle.h !== 0 && handle.v !== 0
  return (
    <button
      type="button"
      tabIndex={corner ? 0 : -1}
      aria-label={`Resize from the ${handle.name}`}
      {...drag}
      onKeyDown={(event) => {
        const step = arrowStep(event)
        if (!step) return
        event.preventDefault()
        event.stopPropagation()
        onResize(resize(rect, handle, step[0], step[1], angle, minSize, false))
      }}
      className={cn(
        "group pointer-events-auto absolute touch-none outline-none",
        handle.cursor,
        corner
          ? "z-10 flex size-6 -translate-1/2 items-center justify-center"
          : handle.h
            ? "inset-y-0 w-3 -translate-x-1/2"
            : "inset-x-0 h-3 -translate-y-1/2"
      )}
      style={{ left: handle.h ? (handle.h > 0 ? "100%" : 0) : undefined, top: handle.v ? (handle.v > 0 ? "100%" : 0) : undefined }}
    >
      {corner && <span className="size-2.5 rounded-[3px] bg-white ring-[1.5px] ring-blue-500 group-focus-visible:ring-4" />}
    </button>
  )
}

export function SelectionBox({ rect, onResize, angle = 0, onRotate, zoom = 1, minSize = 16, label, className }: SelectionBoxProps) {
  const box = React.useRef<HTMLDivElement>(null)
  const rotate = useCanvasDrag({
    onMove: (_, __, event) => {
      const area = box.current!.getBoundingClientRect()
      const raw = (Math.atan2(event.clientY - area.top - area.height / 2, event.clientX - area.left - area.width / 2) * 180) / Math.PI + 90
      const next = Math.round(event.shiftKey ? Math.round(raw / 15) * 15 : raw)
      onRotate?.(((next + 540) % 360) - 180)
    },
  })
  return (
    <div
      ref={box}
      role="group"
      aria-label="Selection"
      className={cn("pointer-events-none absolute top-0 left-0 z-10 origin-top-left", className)}
      style={{
        width: rect.width * zoom,
        height: rect.height * zoom,
        // Drawn at screen size and scaled back, so lines and handles stay sharp at any zoom.
        transform: `translate(${rect.x + rect.width / 2}px, ${rect.y + rect.height / 2}px) rotate(${angle}deg) scale(${1 / zoom}) translate(-50%, -50%)`,
        transformOrigin: "0 0",
      }}
    >
      <div className="absolute inset-0 ring-[1.5px] ring-blue-500" />
      {onResize && handles.map((handle) => <ResizeHandle key={handle.name} handle={handle} box={{ rect, onResize, angle, minSize, zoom }} />)}
      {onRotate && (
        <button
          type="button"
          role="slider"
          aria-label="Turn"
          aria-valuenow={angle}
          aria-valuemin={-180}
          aria-valuemax={180}
          aria-valuetext={`${angle} degrees`}
          {...rotate}
          onKeyDown={(event) => {
            const step = arrowStep(event)
            if (!step) return
            event.preventDefault()
            event.stopPropagation()
            onRotate(((angle + (step[0] || -step[1]) * (event.shiftKey ? 1.5 : 1) + 540) % 360) - 180)
          }}
          className="pointer-events-auto absolute -top-9 left-1/2 flex size-7 -translate-x-1/2 cursor-grab touch-none items-center justify-center rounded-full bg-background text-foreground shadow-sm ring-1 ring-border outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-blue-500 active:cursor-grabbing"
        >
          <RotateCw aria-hidden className="size-3.5" />
        </button>
      )}
      <span className="absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-md bg-blue-600 px-1.5 py-0.5 text-[11px] leading-4 font-medium whitespace-nowrap text-white tabular-nums">
        {label ?? `${Math.round(rect.width)} × ${Math.round(rect.height)}${angle ? ` · ${angle}°` : ""}`}
      </span>
    </div>
  )
}
