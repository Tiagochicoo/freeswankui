import * as React from "react"

import { cn } from "@/lib/utils"

export type Frame = {
  ctx: CanvasRenderingContext2D
  /** Size in CSS pixels. */
  width: number
  height: number
  /** Seconds since the canvas mounted, not counting time spent off screen. */
  time: number
  /** Seconds since the last frame, never more than 0.05. */
  delta: number
  /** In CSS pixels from the top left. `over` is false when the pointer is outside, `down` while it is pressed, `touch` for a finger. */
  pointer: { x: number; y: number; over: boolean; down: boolean; touch: boolean }
  /** True when the text color around the canvas is light. */
  dark: boolean
  /** The inherited text color. */
  color: string
  /** True when the visitor prefers reduced motion. The frame is then drawn once. */
  still: boolean
}

export type Draw = (frame: Frame) => void

export type BackdropProps = {
  /** Three CSS colors. */
  colors?: [string, string, string]
  /** 1 is the normal pace, 0 stands still. */
  speed?: number
  className?: string
}

/** The same number from 0 to 1 for the same input, so an effect can be drawn for any moment. */
export const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453
  return x - Math.floor(x)
}

/** Where the mouse or pen is. With `idle`, a point that strolls around while it is away. Null when there is none, and for a finger. */
export function wander({ pointer, width, height, time, still }: Frame, idle: boolean) {
  if (still) return null
  if (pointer.over && !pointer.touch) return { x: pointer.x, y: pointer.y }
  return idle ? { x: width * (0.5 + 0.38 * Math.cos(time * 0.9)), y: height * (0.5 + 0.34 * Math.sin(time * 1.45)) } : null
}

/** Steps from one point to the next at most `gap` apart, so a fast pointer leaves no holes. */
export function between(from: { x: number; y: number }, to: { x: number; y: number }, gap: number, step: (x: number, y: number) => void) {
  const count = Math.min(60, Math.floor(Math.hypot(to.x - from.x, to.y - from.y) / gap))
  for (let i = 1; i <= count; i++) step(from.x + ((to.x - from.x) * i) / count, from.y + ((to.y - from.y) * i) / count)
  return count > 0
}

const running = new Set<(now: number) => void>()
let request = 0
function tick(now: number) {
  running.forEach((run) => run(now))
  request = running.size ? requestAnimationFrame(tick) : 0
}
function start(run: (now: number) => void) {
  running.add(run)
  if (!request) request = requestAnimationFrame(tick)
}

let probe: CanvasRenderingContext2D | null = null
/** Any CSS color as red, green and blue from 0 to 1. */
export function toRgb(color: string): [number, number, number] {
  probe ??= Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true })
  if (!probe) return [0.5, 0.5, 0.5]
  probe.clearRect(0, 0, 1, 1)
  probe.fillStyle = "#888"
  probe.fillStyle = color
  probe.fillRect(0, 0, 1, 1)
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data
  return [r / 255, g / 255, b / 255]
}

const dots = new Map<string, HTMLCanvasElement>()
/** A soft round glow in one color, to stamp with drawImage. Much cheaper than a gradient for every spark. */
export function softDot(color: string) {
  let dot = dots.get(color)
  if (dot) return dot
  dot = Object.assign(document.createElement("canvas"), { width: 64, height: 64 })
  const ctx = dot.getContext("2d")
  const [r, g, b] = toRgb(color).map((part) => Math.round(part * 255))
  if (ctx) {
    const fill = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    // Eased by hand, since a plain two stop fade shows a hard rim.
    for (const [stop, alpha] of [[0, 1], [0.15, 0.72], [0.35, 0.32], [0.6, 0.1], [0.8, 0.025], [1, 0]]) fill.addColorStop(stop, `rgb(${r} ${g} ${b} / ${alpha})`)
    ctx.fillStyle = fill
    ctx.fillRect(0, 0, 64, 64)
  }
  dots.set(color, dot)
  return dot
}

/** Calls `step` on every frame while the element is on screen, on the shared loop. Not at all under reduced motion. Returns a stop function. */
export function whileSeen(node: Element, step: (time: number, delta: number) => void) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)")
  let [time, last, visible] = [0, 0, false]
  const run = (now: number) => {
    const delta = last ? Math.min((now - last) / 1000, 0.05) : 0
    last = now
    time += delta
    step(time, delta)
  }
  const update = () => {
    running.delete(run)
    last = 0
    if (visible && !motion.matches) start(run)
  }
  const views = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting
    update()
  })
  views.observe(node)
  motion.addEventListener("change", update)
  return () => {
    running.delete(run)
    views.disconnect()
    motion.removeEventListener("change", update)
  }
}

/**
 * A canvas that fills its box and calls `draw` on every frame. All canvases share one loop, stop off screen,
 * and draw a single frame under reduced motion. `create` runs once per mount and returns the draw function.
 */
export function CanvasStage({
  create,
  maxPixels = 2_000_000,
  stillAt = 6,
  className,
  ...props
}: Omit<React.ComponentProps<"canvas">, "create"> & { create: () => Draw; maxPixels?: number; stillAt?: number }) {
  const ref = React.useRef<HTMLCanvasElement>(null)
  const make = React.useRef(create)
  const redraw = React.useRef<() => void>(() => {})

  React.useEffect(() => {
    make.current = create
    redraw.current()
  })

  React.useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const pointer = { x: 0, y: 0, over: false, down: false, touch: false }
    let draw = make.current()
    let time = 0
    let last = 0
    let visible = false
    let [width, height, dark, color] = [0, 0, false, "#888"]

    const paint = (delta: number) => {
      if (!width || !height) return
      const scale = Math.min(devicePixelRatio || 1, 2, Math.sqrt(maxPixels / (width * height)))
      const [w, h] = [Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(height * scale))]
      if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h })
      ctx.setTransform(w / width, 0, 0, h / height, 0, 0)
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = "source-over"
      ctx.clearRect(0, 0, width, height)
      draw({ ctx, width, height, time, delta, pointer, dark, color, still: motion.matches })
    }
    const run = (now: number) => {
      const delta = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      time += delta
      paint(delta)
    }
    const update = () => {
      running.delete(run)
      last = 0
      if (!visible) return
      if (motion.matches) {
        time = stillAt
        paint(0)
      } else start(run)
    }
    const readTheme = () => {
      color = getComputedStyle(canvas).color
      const [r, g, b] = toRgb(color)
      dark = r * 0.3 + g * 0.6 + b * 0.1 > 0.5
      if (motion.matches && visible) paint(0)
    }
    redraw.current = () => {
      if (motion.matches && visible) {
        draw = make.current()
        paint(0)
      }
    }
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = ((event.clientX - box.left) / (box.width || 1)) * width
      pointer.y = ((event.clientY - box.top) / (box.height || 1)) * height
      pointer.over = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= width && pointer.y <= height
      pointer.touch = event.pointerType === "touch"
      if (event.type === "pointerdown") pointer.down = pointer.over
      if (event.type === "pointerup" || event.type === "pointercancel") {
        pointer.down = false
        if (event.pointerType !== "mouse") pointer.over = false
      }
    }
    const leave = () => {
      pointer.over = pointer.down = false
    }

    const sizes = new ResizeObserver(() => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      if (motion.matches && visible) paint(0)
    })
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    const themes = new MutationObserver(readTheme)
    const events = ["pointermove", "pointerdown", "pointerup", "pointercancel"] as const

    readTheme()
    sizes.observe(canvas)
    views.observe(canvas)
    themes.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] })
    events.forEach((name) => addEventListener(name, move, { passive: true }))
    document.documentElement.addEventListener("pointerleave", leave)
    motion.addEventListener("change", update)
    return () => {
      running.delete(run)
      redraw.current = () => {}
      sizes.disconnect()
      views.disconnect()
      themes.disconnect()
      events.forEach((name) => removeEventListener(name, move))
      document.documentElement.removeEventListener("pointerleave", leave)
      motion.removeEventListener("change", update)
    }
  }, [maxPixels, stillAt])

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 size-full", className)} {...props} />
}
