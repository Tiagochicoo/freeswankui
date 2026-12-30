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
  /** In CSS pixels from the top left. `over` is false when the pointer is outside, `down` while it is pressed. */
  pointer: { x: number; y: number; over: boolean; down: boolean }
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

/** Where the pointer is. With `idle`, a point that strolls around while the pointer is away. Null when there is none. */
export function wander({ pointer, width, height, time, still }: Frame, idle: boolean) {
  if (still) return null
  if (pointer.over) return { x: pointer.x, y: pointer.y }
  return idle ? { x: width * (0.5 + 0.36 * Math.cos(time * 1.3)), y: height * (0.5 + 0.3 * Math.sin(time * 2.1)) } : null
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
    const pointer = { x: 0, y: 0, over: false, down: false }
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
