import * as React from "react"

import { cn } from "@/lib/utils"

export type CursorState = { over: string | null; down: boolean }

/** An area with its own cursor. Touch screens and keyboards are not affected. */
export function CursorArea({
  cursor,
  follow = 0.35,
  hideNative = true,
  idle = false,
  onMove,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  cursor: (state: CursorState) => React.ReactNode
  follow?: number
  hideNative?: boolean
  idle?: boolean
  /** Called on every frame with the position in the area and the movement since the last frame. */
  onMove?: (node: HTMLElement, x: number, y: number, dx: number, dy: number) => void
}) {
  const area = React.useRef<HTMLDivElement>(null)
  const mark = React.useRef<HTMLDivElement>(null)
  const moved = React.useRef(onMove)
  const [state, setState] = React.useState<CursorState>({ over: null, down: false })
  React.useEffect(() => {
    moved.current = onMove
  })
  React.useEffect(() => {
    const [box, node] = [area.current!, mark.current!]
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const goal = { x: 0, y: 0 }
    const at = { x: 0, y: 0 }
    let [frame, inside, shown, last] = [0, false, false, 0]
    const show = (on: boolean) => {
      node.style.opacity = on ? "1" : "0"
      if (hideNative) box.toggleAttribute("data-hidden-cursor", on && inside)
      shown = on
    }
    const run = (now: number) => {
      const pace = still ? 1 : 1 - (1 - Math.min(0.99, follow)) ** (Math.min(50, now - (last || now)) / 16.7)
      last = now
      if (idle && !inside) {
        goal.x = box.clientWidth * (0.5 + 0.3 * Math.cos(now / 1300))
        goal.y = box.clientHeight * (0.5 + 0.28 * Math.sin(now / 900))
        if (!shown) {
          Object.assign(at, goal)
          show(true)
        }
      }
      const [dx, dy] = [(goal.x - at.x) * pace, (goal.y - at.y) * pace]
      at.x += dx
      at.y += dy
      node.style.transform = `translate(${at.x}px, ${at.y}px)`
      moved.current?.(node, at.x, at.y, dx, dy)
      frame = (idle && !still) || inside || Math.abs(dx) + Math.abs(dy) > 0.1 ? requestAnimationFrame(run) : 0
    }
    const wake = () => {
      if (!frame) {
        last = 0
        frame = requestAnimationFrame(run)
      }
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      const from = box.getBoundingClientRect()
      goal.x = event.clientX - from.left
      goal.y = event.clientY - from.top
      if (!inside) {
        inside = true
        if (!shown) Object.assign(at, goal)
        show(true)
      }
      const target = event.target as Element
      const over = target.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? (target.closest("a, button, [role=button]") ? "link" : null)
      setState((now) => (now.over === over ? now : { ...now, over }))
      wake()
    }
    const leave = () => {
      inside = false
      show(idle)
      setState({ over: null, down: false })
    }
    const press = (event: PointerEvent) => setState((now) => ({ ...now, down: event.type === "pointerdown" }))
    box.addEventListener("pointermove", move)
    box.addEventListener("pointerleave", leave)
    box.addEventListener("pointerdown", press)
    addEventListener("pointerup", press)
    if (idle) wake()
    return () => {
      cancelAnimationFrame(frame)
      box.removeEventListener("pointermove", move)
      box.removeEventListener("pointerleave", leave)
      box.removeEventListener("pointerdown", press)
      removeEventListener("pointerup", press)
    }
  }, [follow, hideNative, idle])
  return (
    <div ref={area} className={cn("relative overflow-hidden data-hidden-cursor:cursor-none data-hidden-cursor:**:cursor-none", className)} {...props}>
      {children}
      <div ref={mark} aria-hidden className="pointer-events-none absolute top-0 left-0 z-50 opacity-0 transition-opacity duration-200">
        {cursor(state)}
      </div>
    </div>
  )
}
