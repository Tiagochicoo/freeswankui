import * as React from "react"

import { cn } from "@/lib/utils"

/** A field of pictures you can drag in any direction without reaching an end. */
export function EndlessGrid({ images, cell = [170, 210], label = "Gallery", className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { images: { src: string; alt: string }[]; cell?: [number, number]; label?: string }) {
  const area = React.useRef<HTMLDivElement>(null)
  const [grid, setGrid] = React.useState({ cols: 0, rows: 0 })
  const [w, h] = cell
  React.useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setGrid({ cols: Math.ceil(entry.contentRect.width / w) + 2, rows: Math.ceil(entry.contentRect.height / h) + 2 }))
    observer.observe(area.current!)
    return () => observer.disconnect()
  }, [w, h])
  React.useEffect(() => {
    const box = area.current!
    const cards = [...box.querySelectorAll<HTMLImageElement>("[data-cell]")]
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const at = { x: 0, y: 0 }
    const pace = { x: 0, y: 0 }
    let [held, frame, last, visible] = [false, 0, 0, false]
    let from = { x: 0, y: 0 }
    const paint = () => {
      const [left, top] = [Math.floor(at.x / w), Math.floor(at.y / h)]
      cards.forEach((card, i) => {
        // Cells that leave on one side come back on the other with the next picture.
        const [col, row] = [left + (i % grid.cols), top + Math.floor(i / grid.cols)]
        const lift = Math.abs(col % 2) * h * 0.18
        card.style.transform = `translate(${col * w - at.x}px, ${row * h - at.y + lift - h * 0.18}px)`
        const pick = images[(((col + row * 3) % images.length) + images.length) % images.length].src
        if (card.getAttribute("src") !== pick) card.src = pick
      })
    }
    const run = (now: number) => {
      const delta = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      if (!held) {
        const rest = still || document.activeElement === box ? 0 : 14
        pace.x += (rest - pace.x) * Math.min(1, delta * 2.5)
        pace.y += (rest * 0.6 - pace.y) * Math.min(1, delta * 2.5)
        at.x += pace.x * delta
        at.y += pace.y * delta
      }
      paint()
      frame = visible ? requestAnimationFrame(run) : 0
    }
    const down = (event: PointerEvent) => {
      if (event.button) return
      held = true
      from = { x: event.clientX, y: event.clientY }
      pace.x = pace.y = 0
      box.setPointerCapture(event.pointerId)
    }
    const move = (event: PointerEvent) => {
      if (!held) return
      const [dx, dy] = [from.x - event.clientX, from.y - event.clientY]
      from = { x: event.clientX, y: event.clientY }
      at.x += dx
      at.y += dy
      pace.x = pace.x * 0.6 + dx * 60 * 0.4
      pace.y = pace.y * 0.6 + dy * 60 * 0.4
    }
    const up = () => {
      held = false
      if (still) pace.x = pace.y = 0
    }
    const key = (event: KeyboardEvent) => {
      const step = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[event.key]
      if (!step) return
      event.preventDefault()
      if (still) {
        at.x += step[0] * w
        at.y += step[1] * h
      } else {
        pace.x += step[0] * w * 2.5
        pace.y += step[1] * h * 2.5
      }
    }
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      last = 0
      if (visible && !frame) frame = requestAnimationFrame(run)
    })
    views.observe(box)
    paint()
    box.addEventListener("pointerdown", down)
    box.addEventListener("pointermove", move)
    box.addEventListener("pointerup", up)
    box.addEventListener("pointercancel", up)
    box.addEventListener("keydown", key)
    return () => {
      cancelAnimationFrame(frame)
      views.disconnect()
      box.removeEventListener("pointerdown", down)
      box.removeEventListener("pointermove", move)
      box.removeEventListener("pointerup", up)
      box.removeEventListener("pointercancel", up)
      box.removeEventListener("keydown", key)
    }
  }, [images, grid, w, h])
  return (
    <div ref={area} role="group" tabIndex={0} aria-label={`${label}: ${images.map((image) => image.alt).join(", ")}. Use the arrow keys to move.`} className={cn("relative h-88 w-full cursor-grab touch-none overflow-hidden outline-none select-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing", className)} {...props}>
      {Array.from({ length: grid.cols * grid.rows }, (_, i) => <img key={i} data-cell alt="" draggable={false} className="absolute top-0 left-0 rounded-xl object-cover" style={{ width: w - 12, height: h - 12 }} />)}
    </div>
  )
}
