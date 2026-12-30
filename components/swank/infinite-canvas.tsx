"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type CanvasItem = { id: string; label: string; x: number; y: number; width: number; height: number; locked?: boolean }
export type CanvasView = { x: number; y: number; zoom: number }

export type InfiniteCanvasProps<Item extends CanvasItem> = {
  label: string
  items: Item[]
  renderItem: (item: Item, selected: boolean) => React.ReactNode
  selected?: string
  onSelect: (id: string | undefined) => void
  /** Called while an item is moved or resized. */
  onItemChange: (id: string, change: Partial<Pick<CanvasItem, "x" | "y" | "width" | "height">>) => void
  /** Called for the Delete key. */
  onRemove?: (id: string) => void
  /** "place" calls onPlace with the spot that was clicked. */
  mode?: "select" | "pan" | "place"
  onPlace?: (x: number, y: number) => void
  view: CanvasView
  onViewChange: React.Dispatch<React.SetStateAction<CanvasView>>
  /** Drawn over the items in canvas coordinates, such as cursors and comment pins. */
  children?: React.ReactNode
  className?: string
}

/** Zooms while the given point of the canvas element stays in place. */
export function zoomAt(view: CanvasView, zoom: number, x: number, y: number): CanvasView {
  const next = Math.min(3, Math.max(0.2, zoom))
  const ratio = next / view.zoom
  return { zoom: next, x: x - (x - view.x) * ratio, y: y - (y - view.y) * ratio }
}

const corners = {
  nw: "-top-1.25 -left-1.25 cursor-nwse-resize",
  ne: "-top-1.25 -right-1.25 cursor-nesw-resize",
  sw: "-bottom-1.25 -left-1.25 cursor-nesw-resize",
  se: "-right-1.25 -bottom-1.25 cursor-nwse-resize",
}
type Corner = keyof typeof corners
type Gesture = { x: number; y: number; view: CanvasView } & (
  { kind: "pan" } | { kind: "move"; item: CanvasItem } | { kind: "resize"; item: CanvasItem; corner: Corner }
)

/** Drag to move, scroll to pan, and pinch or scroll with Ctrl or Cmd to zoom. Shift keeps the shape while resizing. Arrow keys nudge the focused item, with Shift for bigger steps. */
export function InfiniteCanvas<Item extends CanvasItem>({
  label,
  items,
  renderItem,
  selected,
  onSelect,
  onItemChange,
  onRemove,
  mode = "select",
  onPlace,
  view,
  onViewChange,
  children,
  className,
}: InfiniteCanvasProps<Item>) {
  const box = React.useRef<HTMLDivElement>(null)
  const gesture = React.useRef<Gesture | null>(null)
  const fingers = React.useRef(new Map<number, { x: number; y: number; target: EventTarget }>())
  const pinch = React.useRef<{ far: number; x: number; y: number; view: CanvasView } | null>(null)
  const spread = () => {
    const [a, b] = [...fingers.current.values()]
    const area = box.current!.getBoundingClientRect()
    return { far: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2 - area.left, y: (a.y + b.y) / 2 - area.top }
  }
  // Two fingers always move the canvas, whatever they land on. The first finger lets go of what it held.
  const pinching = {
    onPointerDownCapture: (event: React.PointerEvent) => {
      if (event.pointerType !== "touch") return
      fingers.current.set(event.pointerId, { x: event.clientX, y: event.clientY, target: event.target })
      if (fingers.current.size < 2) return
      event.stopPropagation()
      if (fingers.current.size > 2) return
      gesture.current = null
      const [[id, held]] = fingers.current
      held.target.dispatchEvent(new PointerEvent("pointercancel", { bubbles: true, pointerId: id, pointerType: "touch" }))
      pinch.current = { ...spread(), view }
    },
    onPointerMoveCapture: (event: React.PointerEvent) => {
      const finger = fingers.current.get(event.pointerId)
      if (!finger) return
      Object.assign(finger, { x: event.clientX, y: event.clientY })
      const from = pinch.current
      if (!from) return
      event.stopPropagation()
      if (fingers.current.size < 2) return
      const now = spread()
      const next = zoomAt(from.view, (from.view.zoom * now.far) / from.far, from.x, from.y)
      onViewChange({ ...next, x: next.x + now.x - from.x, y: next.y + now.y - from.y })
    },
    onPointerUpCapture: (event: React.PointerEvent) => {
      fingers.current.delete(event.pointerId)
      if (!fingers.current.size) pinch.current = null
    },
    onPointerCancelCapture: (event: React.PointerEvent) => {
      if (!event.nativeEvent.isTrusted) return
      fingers.current.delete(event.pointerId)
      if (!fingers.current.size) pinch.current = null
    },
  }
  React.useEffect(() => {
    const element = box.current!
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      const rect = element.getBoundingClientRect()
      onViewChange((old) =>
        event.ctrlKey || event.metaKey
          ? zoomAt(old, old.zoom * Math.exp(-event.deltaY / 200), event.clientX - rect.left, event.clientY - rect.top)
          : { ...old, x: old.x - event.deltaX, y: old.y - event.deltaY }
      )
    }
    element.addEventListener("wheel", onWheel, { passive: false })
    return () => element.removeEventListener("wheel", onWheel)
  }, [onViewChange])

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    if (target.closest("[data-overlay]")) return
    const start = { x: event.clientX, y: event.clientY, view }
    const item = items.find((entry) => entry.id === target.closest<HTMLElement>("[data-item]")?.dataset.item)
    if (mode === "place") {
      const rect = event.currentTarget.getBoundingClientRect()
      event.preventDefault()
      onPlace?.(Math.round((event.clientX - rect.left - view.x) / view.zoom), Math.round((event.clientY - rect.top - view.y) / view.zoom))
      return
    }
    if (mode === "pan" || event.button === 1 || !item) {
      if (mode !== "pan" && event.button === 0) onSelect(undefined)
      gesture.current = { ...start, kind: "pan" }
    } else {
      onSelect(item.id)
      if (item.locked || target.closest("input, textarea, [contenteditable]")) return
      const corner = target.closest<HTMLElement>("[data-corner]")?.dataset.corner as Corner | undefined
      gesture.current = corner ? { ...start, kind: "resize", item, corner } : { ...start, kind: "move", item }
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const onPointerMove = (event: React.PointerEvent) => {
    const from = gesture.current
    if (!from) return
    const [dx, dy] = [event.clientX - from.x, event.clientY - from.y]
    if (from.kind === "pan") return onViewChange((old) => ({ ...old, x: from.view.x + dx, y: from.view.y + dy }))
    if (Math.abs(dx) + Math.abs(dy) < 2) return
    const { item } = from
    const [mx, my] = [Math.round(dx / view.zoom), Math.round(dy / view.zoom)]
    if (from.kind === "move") return onItemChange(item.id, { x: item.x + mx, y: item.y + my })
    const west = from.corner.endsWith("w")
    const north = from.corner.startsWith("n")
    let width = Math.max(24, item.width + (west ? -mx : mx))
    let height = Math.max(24, item.height + (north ? -my : my))
    if (event.shiftKey) {
      const grow = Math.max(width / item.width, height / item.height)
      ;[width, height] = [Math.round(item.width * grow), Math.round(item.height * grow)]
    }
    onItemChange(item.id, { width, height, x: west ? item.x + item.width - width : item.x, y: north ? item.y + item.height - height : item.y })
  }
  const stop = () => {
    gesture.current = null
  }
  const onKeyDown = (event: React.KeyboardEvent, item: Item) => {
    if (event.target !== event.currentTarget) return
    const step = event.shiftKey ? 10 : 1
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
    if (event.key === "Enter" || event.key === " ") onSelect(item.id)
    else if (event.key === "Escape") onSelect(undefined)
    else if ((event.key === "Delete" || event.key === "Backspace") && onRemove && !item.locked) onRemove(item.id)
    else if (moves[event.key] && !item.locked) onItemChange(item.id, { x: item.x + moves[event.key][0], y: item.y + moves[event.key][1] })
    else return
    event.preventDefault()
  }
  const current = items.find((item) => item.id === selected)
  const dot = 20 * (view.zoom < 0.5 ? view.zoom * 2 : view.zoom)
  return (
    <div
      ref={box}
      role="group"
      aria-label={label}
      {...pinching}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
      style={{ backgroundPosition: `${view.x}px ${view.y}px`, backgroundSize: `${dot}px ${dot}px` }}
      className={cn(
        "relative h-96 w-full touch-none overflow-hidden bg-muted/40 bg-[radial-gradient(circle,color-mix(in_oklab,var(--foreground)_14%,transparent)_1px,transparent_1px)] select-none",
        mode === "pan" && "cursor-grab active:cursor-grabbing",
        mode === "place" && "cursor-crosshair",
        className
      )}
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})`, "--px": `${1 / view.zoom}px` } as React.CSSProperties}
      >
        {items.map((item) => {
          const active = item.id === selected
          return (
            <div
              key={item.id}
              data-item={item.id}
              role="group"
              aria-roledescription="canvas item"
              tabIndex={0}
              aria-current={active || undefined}
              aria-label={item.label}
              onKeyDown={(event) => onKeyDown(event, item)}
              className={cn(
                "group/item absolute outline-none",
                mode === "select" && !item.locked && "cursor-move",
                mode !== "select" && "cursor-[inherit]"
              )}
              style={{ left: item.x, top: item.y, width: item.width, height: item.height }}
            >
              {renderItem(item, active)}
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute inset-0 outline-[length:calc(1.5*var(--px))] outline-offset-[calc(5*var(--px))] outline-transparent transition-[outline-color,outline-offset] duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover/item:outline-offset-0 group-hover/item:outline-brand-500/50 group-focus-visible/item:outline-offset-0 group-focus-visible/item:outline-brand-500 motion-reduce:transition-none",
                  active && "outline-offset-0 outline-brand-500 group-hover/item:outline-brand-500"
                )}
              />
            </div>
          )
        })}
        {/* Above every item, so handles stay in reach when something overlaps. */}
        {current && !current.locked && mode === "select" && (
          <div
            aria-hidden
            data-item={current.id}
            className="pointer-events-none absolute"
            style={{ left: current.x, top: current.y, width: current.width, height: current.height }}
          >
            {(Object.keys(corners) as Corner[]).map((corner) => (
              <span
                key={corner}
                data-corner={corner}
                style={{ scale: 1 / view.zoom }}
                className={cn(
                  "pointer-events-auto absolute size-2.5 rounded-[3.5px] bg-linear-to-b from-white to-neutral-100 shadow-[0_1px_3px_rgb(0_0_0/0.35)] ring-[1.5px] ring-brand-500 after:absolute after:-inset-2 pointer-coarse:after:-inset-4",
                  corners[corner]
                )}
              />
            ))}
            <span
              className="absolute top-full left-1/2 origin-top rounded-md bg-brand-600 px-1.5 py-0.5 text-[11px] leading-4 font-medium whitespace-nowrap text-white tabular-nums shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_1px_3px_rgb(0_0_0/0.25)]"
              style={{ transform: `translate(-50%, ${10 / view.zoom}px) scale(${1 / view.zoom})` }}
            >
              {Math.round(current.width)} × {Math.round(current.height)}
            </span>
          </div>
        )}
        {children && <div data-overlay>{children}</div>}
      </div>
    </div>
  )
}

/** Zoom out, reset and zoom in. */
export function ZoomControls({
  zoom,
  onZoom,
  onReset,
  className,
}: {
  zoom: number
  onZoom: (zoom: number) => void
  onReset: () => void
  className?: string
}) {
  return (
    <div role="group" aria-label="Zoom" className={cn("flex rounded-xl bg-popover p-0.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_1px_2px_rgb(0_0_0/0.08),0_8px_20px_-8px_rgb(0_0_0/0.22)] ring-1 ring-border", className)}>
      <SwankButton variant="ghost" size="icon-sm" aria-label="Zoom out" onClick={() => onZoom(zoom / 1.25)}>
        <Minus />
      </SwankButton>
      <SwankButton variant="ghost" size="sm" aria-label="Reset view" className="w-13 tabular-nums" onClick={onReset}>
        {Math.round(zoom * 100)}%
      </SwankButton>
      <SwankButton variant="ghost" size="icon-sm" aria-label="Zoom in" onClick={() => onZoom(zoom * 1.25)}>
        <Plus />
      </SwankButton>
    </div>
  )
}
