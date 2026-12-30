"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type CanvasRect = { x: number; y: number; width: number; height: number }

/** How much larger or smaller an element is drawn than its CSS size, counting every zoomed parent. */
export function scaleOf(element: Element) {
  let scale = 1
  for (let node: Element | null = element; node; node = node.parentElement) {
    const style = getComputedStyle(node)
    if (style.transform !== "none") {
      const matrix = new DOMMatrix(style.transform)
      scale *= Math.sqrt(Math.abs(matrix.a * matrix.d - matrix.b * matrix.c))
    }
    if (style.scale !== "none") {
      const [x, y = x] = style.scale.split(" ").map(Number)
      scale *= Math.sqrt(x * y)
    }
  }
  return scale || 1
}

export type CanvasDrag = {
  onStart?: (event: React.PointerEvent<HTMLElement>) => void
  /** The distance from the start, in canvas pixels. */
  onMove?: (dx: number, dy: number, event: React.PointerEvent<HTMLElement>) => void
  /** `moved` is false for a plain press. */
  onEnd?: (moved: boolean, event: React.PointerEvent<HTMLElement>) => void
  disabled?: boolean
  /** The scale the element sets on itself to keep its size on screen, such as 1 / zoom. */
  ownScale?: number
}

/** Pointer handlers for dragging inside a zoomed canvas. The canvas under the element does not pan. */
export function useCanvasDrag({ onStart, onMove, onEnd, disabled, ownScale = 1 }: CanvasDrag) {
  const start = React.useRef<{ id: number; x: number; y: number; scale: number; moved: boolean } | null>(null)
  const end = (event: React.PointerEvent<HTMLElement>) => {
    if (start.current?.id !== event.pointerId) return
    const { moved } = start.current
    start.current = null
    onEnd?.(moved, event)
  }
  return {
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
      const control = (event.target as Element).closest("input, textarea, select, button, a, [contenteditable=true], [data-no-drag]")
      if (disabled || start.current || event.button !== 0 || (control && control !== event.currentTarget && event.currentTarget.contains(control))) return
      event.stopPropagation()
      event.currentTarget.setPointerCapture(event.pointerId)
      start.current = { id: event.pointerId, x: event.clientX, y: event.clientY, scale: scaleOf(event.currentTarget) / ownScale, moved: false }
      onStart?.(event)
    },
    onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
      const from = start.current
      if (from?.id !== event.pointerId) return
      const [dx, dy] = [event.clientX - from.x, event.clientY - from.y]
      if (!from.moved && Math.hypot(dx, dy) < 4) return
      from.moved = true
      onMove?.(dx / from.scale, dy / from.scale, event)
    },
    onPointerUp: end,
    onPointerCancel: end,
  }
}

export const arrowStep = (event: React.KeyboardEvent): [number, number] | undefined => {
  const step = event.shiftKey ? 10 : 1
  return ({ ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] } as Record<string, [number, number]>)[event.key]
}

export type CanvasObjectProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
  /** The name for screen readers. */
  label: string
  x: number
  y: number
  width?: number
  height?: number
  /** Degrees to turn it. */
  tilt?: number
  selected?: boolean
  /** Called on press and on focus. `add` is true while Shift is held. */
  onSelect?: (add: boolean) => void
  /** Called with the new position while dragging, and for the arrow keys. */
  onMove?: (x: number, y: number) => void
  /** Called once a drag ends. */
  onMoveEnd?: () => void
  /** Keeps it in place. */
  locked?: boolean
}

export function CanvasObject({
  label,
  x,
  y,
  width,
  height,
  tilt = 0,
  selected,
  onSelect,
  onMove,
  onMoveEnd,
  locked,
  className,
  style,
  onKeyDown,
  children,
  ...props
}: CanvasObjectProps) {
  const from = React.useRef({ x, y })
  const pressed = React.useRef(false)
  const drag = useCanvasDrag({
    onStart: (event) => {
      from.current = { x, y }
      if (!selected || event.shiftKey) onSelect?.(event.shiftKey)
    },
    onMove: (dx, dy) => !locked && onMove?.(Math.round(from.current.x + dx), Math.round(from.current.y + dy)),
    onEnd: (moved) => moved && onMoveEnd?.(),
  })
  const movable = Boolean(onMove) && !locked
  return (
    <div
      role="group"
      aria-label={label}
      tabIndex={0}
      data-node=""
      data-selected={selected || undefined}
      {...props}
      {...drag}
      onPointerDown={(event) => {
        pressed.current = true
        drag.onPointerDown(event)
      }}
      onPointerUp={(event) => {
        pressed.current = false
        drag.onPointerUp(event)
      }}
      onFocus={(event) => {
        if (event.target === event.currentTarget && !pressed.current && !selected) onSelect?.(false)
        pressed.current = false
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        const step = arrowStep(event)
        if (event.target !== event.currentTarget || event.defaultPrevented || locked || !onMove || !step) return
        event.preventDefault()
        event.stopPropagation()
        onMove(x + step[0], y + step[1])
        onMoveEnd?.()
      }}
      className={cn(
        // The outline starts a little wide and springs onto the edge.
        "absolute top-0 left-0 rounded-xl outline-2 outline-offset-6 outline-transparent transition-[outline-color,outline-offset,box-shadow] duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] select-none focus-visible:outline-offset-1 focus-visible:outline-brand-500 motion-reduce:transition-none",
        movable && "cursor-grab touch-none active:cursor-grabbing",
        movable && !selected && "hover:outline-offset-0 hover:outline-brand-500/40",
        selected && "outline-offset-0 outline-brand-500",
        className
      )}
      style={{ width, height, transform: `translate(${x}px, ${y}px)${tilt ? ` rotate(${tilt}deg)` : ""}`, ...style }}
    >
      {children}
    </div>
  )
}
