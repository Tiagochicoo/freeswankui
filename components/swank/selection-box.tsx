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
  /** Leave out for a plain outline. Shift keeps the shape, and Alt resizes from the middle. */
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
  /** Leaves the label out. */
  hideLabel?: boolean
  className?: string
}

const handles = [
  { name: "top left", h: -1, v: -1 },
  { name: "top right", h: 1, v: -1 },
  { name: "bottom right", h: 1, v: 1 },
  { name: "bottom left", h: -1, v: 1 },
  { name: "top", h: 0, v: -1 },
  { name: "right", h: 1, v: 0 },
  { name: "bottom", h: 0, v: 1 },
  { name: "left", h: -1, v: 0 },
]
type Handle = (typeof handles)[number]

/** The resize arrow that matches the way the handle points once the box is turned. */
const cursorFor = (handle: Handle, angle: number) => {
  const way = Math.round((Math.atan2(handle.v, handle.h) * 180) / Math.PI + angle)
  return ["ew-resize", "nwse-resize", "ns-resize", "nesw-resize"][((Math.round(way / 45) % 4) + 4) % 4]
}

/** Resizes from one handle and keeps the opposite side still, also when the box is turned. */
function resize(rect: CanvasRect, handle: Handle, dx: number, dy: number, angle: number, minSize: number, keepShape: boolean, both = false): CanvasRect {
  const turn = (angle * Math.PI) / 180
  const localX = dx * Math.cos(turn) + dy * Math.sin(turn)
  const localY = dy * Math.cos(turn) - dx * Math.sin(turn)
  const twice = both ? 2 : 1
  let width = Math.max(minSize, rect.width + handle.h * localX * twice)
  let height = Math.max(minSize, rect.height + handle.v * localY * twice)
  if (keepShape && handle.h && handle.v) {
    const grow = Math.max(width / rect.width, height / rect.height)
    width = rect.width * grow
    height = rect.height * grow
  }
  const [moveX, moveY] = both ? [0, 0] : [((width - rect.width) / 2) * handle.h, ((height - rect.height) / 2) * handle.v]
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
    onMove: (dx, dy, event) => onResize(resize(from.current, handle, dx, dy, angle, minSize, event.shiftKey, event.altKey)),
  })
  const corner = handle.h !== 0 && handle.v !== 0
  // Short sides have no room for a grip, but they can still be dragged.
  const grip = !corner && (handle.h ? rect.height : rect.width) * zoom > 72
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
        "group pointer-events-auto absolute flex touch-none items-center justify-center outline-none",
        corner
          ? "z-10 size-7 -translate-1/2 pointer-coarse:size-10"
          : handle.h
            ? "inset-y-0 w-3.5 -translate-x-1/2 pointer-coarse:w-7"
            : "inset-x-0 h-3.5 -translate-y-1/2 pointer-coarse:h-7"
      )}
      style={{
        cursor: cursorFor(handle, angle), left: handle.h ? (handle.h > 0 ? "100%" : 0) : undefined, top: handle.v ? (handle.v > 0 ? "100%" : 0) : undefined }}
    >
      {(corner || grip) && (
        <span
          className={cn(
            "bg-linear-to-b from-white to-neutral-100 shadow-[0_1px_3px_rgb(0_0_0/0.35)] ring-[1.5px] ring-brand-500 transition-[scale,box-shadow] duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:scale-125 group-focus-visible:scale-125 group-focus-visible:ring-3 group-active:scale-110 motion-reduce:transition-none pointer-coarse:scale-125",
            corner ? "size-2.5 rounded-[3.5px]" : handle.h ? "h-5 w-1.5 rounded-full" : "h-1.5 w-5 rounded-full"
          )}
        />
      )}
    </button>
  )
}

export function SelectionBox({ rect, onResize, angle = 0, onRotate, zoom = 1, minSize = 16, label, hideLabel, className }: SelectionBoxProps) {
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
      <div className="absolute inset-0 ring-[1.5px] ring-brand-500 transition-[inset,opacity] duration-250 ease-[cubic-bezier(0.3,1.6,0.5,1)] motion-reduce:transition-none starting:-inset-2 starting:opacity-0" />
      {onRotate && <span aria-hidden className="absolute bottom-full left-1/2 h-4 w-px -translate-x-1/2 bg-brand-500" />}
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
          className="pointer-events-auto absolute -top-11 left-1/2 flex size-7 -translate-x-1/2 cursor-grab touch-none items-center justify-center rounded-full bg-popover text-popover-foreground shadow-[0_1px_2px_rgb(0_0_0/0.12),0_4px_10px_-3px_rgb(0_0_0/0.25)] ring-1 ring-border outline-none after:absolute after:-inset-1.5 hover:text-brand-600 focus-visible:ring-2 focus-visible:ring-brand-500 active:cursor-grabbing active:bg-brand-600 active:text-white dark:hover:text-brand-400 dark:active:text-white"
        >
          <RotateCw aria-hidden className="size-3.5" />
        </button>
      )}
      {!hideLabel && <span className="absolute top-full left-1/2 mt-2.5 -translate-x-1/2 rounded-md bg-brand-600 px-1.5 py-0.5 text-[11px] shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_1px_3px_rgb(0_0_0/0.25)] leading-4 font-medium whitespace-nowrap text-white tabular-nums">
        {label ?? `${Math.round(rect.width)} × ${Math.round(rect.height)}${angle ? ` · ${angle < 0 ? "−" : ""}${Math.abs(angle)}°` : ""}`}
      </span>}
    </div>
  )
}
