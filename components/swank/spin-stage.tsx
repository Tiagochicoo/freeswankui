import * as React from "react"

import { cn } from "@/lib/utils"

export type Picture = { src: string; alt: string }
export type Pose = { transform: string; opacity?: number; filter?: string; zIndex?: number }
export type SpinStageProps = Omit<React.ComponentProps<"div">, "children"> & { images: Picture[]; label?: string; drift?: number; snap?: boolean; dragWidth?: number; vertical?: boolean; imageClassName?: string }

/** A set of pictures you can drag, throw or move with the arrow keys. `pose` says where each one goes. */
export function SpinStage({
  images,
  pose,
  repeat = 1,
  label = "Gallery",
  drift = 0.25,
  snap = false,
  dragWidth = 170,
  vertical = false,
  imageClassName,
  className,
  ...props
}: SpinStageProps & { pose: (offset: number, count: number, box: { width: number; height: number }) => Pose; /** Shows the set this many times, to fill a large ring. */ repeat?: number }) {
  const stage = React.useRef<HTMLDivElement>(null)
  const place = React.useRef(pose)
  React.useEffect(() => {
    place.current = pose
  })
  const all = Array.from({ length: repeat }, () => images).flat()
  const count = all.length
  React.useEffect(() => {
    const box = stage.current!
    const cards = [...box.querySelectorAll<HTMLElement>("[data-card]")]
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    let [at, pace, goal, held, over, visible, frame, last] = [0, still ? 0 : drift, null as number | null, false, false, false, 0, 0]
    let [from, moved] = [0, 0]
    const paint = () => {
      const size = { width: box.clientWidth, height: box.clientHeight }
      cards.forEach((card, i) => {
        const offset = ((((i - at + count / 2) % count) + count) % count) - count / 2
        const { transform, opacity = 1, filter = "", zIndex = Math.round(100 - Math.abs(offset) * 5) } = place.current(offset, count, size)
        card.style.transform = `translate(-50%, -50%) ${transform}`
        card.style.opacity = String(Math.max(0, opacity))
        card.style.filter = filter
        card.style.zIndex = String(zIndex)
        card.style.visibility = opacity <= 0.01 ? "hidden" : "visible"
      })
    }
    const run = (now: number) => {
      const delta = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      if (goal !== null) {
        at += (goal - at) * (still ? 1 : 1 - Math.exp(-delta * 9))
        if (Math.abs(goal - at) < 0.002) {
          at = goal
          goal = null
          pace = 0
        }
      } else if (!held) {
        const rest = still || over || document.activeElement === box ? 0 : drift
        pace += (rest - pace) * (1 - Math.exp(-delta * 2.2))
        at += pace * delta
        if (snap && Math.abs(pace) < 0.35 && Math.abs(pace - drift) > 0.02 && rest === 0 && at !== Math.round(at)) goal = Math.round(at)
      }
      paint()
      frame = visible && (!still || goal !== null || held) ? requestAnimationFrame(run) : 0
    }
    const wake = () => {
      if (!frame) {
        last = 0
        frame = requestAnimationFrame(run)
      }
    }
    const along = (event: PointerEvent) => (vertical ? event.clientY : event.clientX)
    const down = (event: PointerEvent) => {
      if (event.button) return
      held = true
      goal = null
      from = along(event)
      moved = event.timeStamp
      pace = 0
      wake()
    }
    const move = (event: PointerEvent) => {
      if (!held) return
      const step = -(along(event) - from) / dragWidth
      if (step && !box.hasPointerCapture(event.pointerId)) box.setPointerCapture(event.pointerId)
      from = along(event)
      at += step
      const time = Math.max(1, event.timeStamp - moved) / 1000
      moved = event.timeStamp
      pace = pace * 0.6 + Math.max(-14, Math.min(14, step / time)) * 0.4
      wake()
    }
    const up = (event: PointerEvent) => {
      if (!held) return
      held = false
      if (event.timeStamp - moved > 90) pace = 0
      if (still || (snap && Math.abs(pace) < 0.5)) goal = Math.round(at)
      wake()
    }
    const key = (event: KeyboardEvent) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
      if (!step) return
      event.preventDefault()
      goal = Math.round(goal ?? at) + step
      wake()
    }
    const hover = (event: PointerEvent) => {
      over = event.type === "pointerenter" && event.pointerType === "mouse"
    }
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) wake()
    })
    const sizes = new ResizeObserver(paint)
    views.observe(box)
    sizes.observe(box)
    box.addEventListener("pointerdown", down)
    box.addEventListener("pointermove", move)
    box.addEventListener("pointerup", up)
    box.addEventListener("pointercancel", up)
    box.addEventListener("pointerenter", hover)
    box.addEventListener("pointerleave", hover)
    box.addEventListener("keydown", key)
    return () => {
      cancelAnimationFrame(frame)
      views.disconnect()
      sizes.disconnect()
      box.removeEventListener("pointerdown", down)
      box.removeEventListener("pointermove", move)
      box.removeEventListener("pointerup", up)
      box.removeEventListener("pointercancel", up)
      box.removeEventListener("pointerenter", hover)
      box.removeEventListener("pointerleave", hover)
      box.removeEventListener("keydown", key)
    }
  }, [count, drift, snap, dragWidth, vertical])
  return (
    <div
      ref={stage}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${label}. Use the arrow keys to turn it.`}
      tabIndex={0}
      className={cn("relative h-80 w-full cursor-grab overflow-hidden outline-none select-none [perspective:1000px] focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing", vertical ? "touch-pan-x" : "touch-pan-y", className)}
      {...props}
    >
      {all.map((image, i) => (
        <img
          key={i}
          data-card
          src={image.src}
          alt={i < images.length ? image.alt : ""}
          draggable={false}
          className={cn("invisible absolute top-1/2 left-1/2 h-52 w-40 rounded-xl object-cover", imageClassName)}
        />
      ))}
    </div>
  )
}
