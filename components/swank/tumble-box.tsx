import * as React from "react"

import { useStill } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

type Body = { node: HTMLElement; x: number; y: number; px: number; py: number; turn: number; spin: number; w: number; h: number; radius: number; balls: number[] }

/**
 * Drops your tags or pictures into a box with gravity, where people can pick them up and toss them.
 * With the keyboard, the arrow keys shove the pile and Space tosses it. Each one is a row of balls joined together, so no physics package is needed.
 */
export function TumbleBox({ gravity = 1, label = "Things in a box", className, children, ...props }: React.ComponentProps<"div"> & { gravity?: number; label?: string }) {
  const box = React.useRef<HTMLDivElement>(null)
  const still = useStill()
  const things = React.Children.toArray(children)
  React.useEffect(() => {
    const root = box.current!
    const nodes = [...root.children] as HTMLElement[]
    if (still) return
    const seed = (i: number) => Math.abs(Math.sin(i * 12.9 + 4.7) * 43758.5) % 1
    let bodies: Body[] = []
    const place = () => {
      const wide = root.clientWidth
      bodies = nodes.map((node, i) => {
        const [w, h] = [node.offsetWidth, node.offsetHeight]
        const radius = Math.min(w, h) / 2
        const reach = Math.max(w, h) / 2 - radius
        const count = Math.max(1, Math.ceil((reach * 2) / radius) + 1)
        const x = w / 2 + seed(i) * Math.max(0, wide - w)
        const y = -40 - i * 46
        return { node, x, y, px: x - (seed(i + 9) - 0.5) * 3, py: y, turn: (seed(i + 5) - 0.5) * 0.9, spin: 0, w, h, radius, balls: Array.from({ length: count }, (_, b) => (count === 1 ? 0 : (b / (count - 1)) * 2 - 1) * reach) }
      })
    }
    // Balls run along the longer side.
    const ball = (b: Body, along: number) => {
      const angle = b.turn + (b.h > b.w ? Math.PI / 2 : 0)
      return [b.x + Math.cos(angle) * along, b.y + Math.sin(angle) * along] as const
    }
    const push = (b: Body, x: number, y: number, dx: number, dy: number, share: number) => {
      const inertia = (b.w * b.w + b.h * b.h) / 12
      const twist = ((x - b.x) * dy - (y - b.y) * dx) / inertia
      const give = 1 / (1 + Math.abs(twist) * 4)
      b.x += dx * share * give
      b.y += dy * share * give
      b.turn += twist * share * 0.55
      b.spin = b.spin * 0.98 + twist * share * 0.18
    }
    const held = { body: null as Body | null, x: 0, y: 0, dx: 0, dy: 0 }
    let [frame, last, visible] = [0, 0, false]
    const step = () => {
      const [wide, tall] = [root.clientWidth, root.clientHeight]
      for (const b of bodies) {
        const [vx, vy] = [(b.x - b.px) * 0.992, (b.y - b.py) * 0.992]
        b.px = b.x
        b.py = b.y
        if (held.body === b) {
          b.x += (held.x - held.dx - b.x) * 0.35
          b.y += (held.y - held.dy - b.y) * 0.35
          b.spin *= 0.9
        } else {
          b.x += Math.max(-30, Math.min(30, vx))
          // Thrown things stop at the top instead of leaving.
          b.y += Math.max(b.y < b.radius ? 0 : -30, Math.min(30, vy)) + 0.32 * gravity
        }
        b.turn += Math.max(-0.2, Math.min(0.2, b.spin))
        b.spin *= 0.985
      }
      for (let pass = 0; pass < 4; pass++) {
        for (let i = 0; i < bodies.length; i++) {
          const a = bodies[i]
          for (let j = i + 1; j < bodies.length; j++) {
            const b = bodies[j]
            if (Math.hypot(a.x - b.x, a.y - b.y) > (Math.max(a.w, a.h) + Math.max(b.w, b.h)) / 2) continue
            for (const p of a.balls) for (const q of b.balls) {
              const [ax, ay] = ball(a, p)
              const [bx, by] = ball(b, q)
              const far = Math.hypot(bx - ax, by - ay) || 0.01
              const deep = a.radius + b.radius - far
              if (deep <= 0) continue
              const [nx, ny] = [(bx - ax) / far, (by - ay) / far]
              push(a, ax + nx * a.radius, ay + ny * a.radius, -nx * deep, -ny * deep, held.body === a ? 0 : 0.42)
              push(b, bx - nx * b.radius, by - ny * b.radius, nx * deep, ny * deep, held.body === b ? 0 : 0.42)
            }
          }
          for (const p of a.balls) {
            const [x, y] = ball(a, p)
            if (y + a.radius > tall) {
              push(a, x, y + a.radius, 0, tall - y - a.radius, 0.8)
              a.px += (a.x - a.px) * 0.06
              a.spin *= 0.94
            }
            if (x - a.radius < 0) push(a, x - a.radius, y, a.radius - x, 0, 0.8)
            if (x + a.radius > wide) push(a, x + a.radius, y, wide - x - a.radius, 0, 0.8)
          }
        }
      }
    }
    const run = (now: number) => {
      const steps = Math.min(3, Math.max(1, Math.round((now - (last || now - 16)) / 16.7)))
      last = now
      for (let i = 0; i < steps; i++) step()
      for (const b of bodies) {
        b.node.style.transform = `translate(${b.x - b.w / 2}px, ${b.y - b.h / 2}px) rotate(${b.turn}rad)`
        b.node.style.opacity = "1"
      }
      frame = visible ? requestAnimationFrame(run) : 0
    }
    const at = (event: PointerEvent) => {
      const from = root.getBoundingClientRect()
      return [((event.clientX - from.left) / from.width) * root.clientWidth, ((event.clientY - from.top) / from.height) * root.clientHeight]
    }
    const down = (event: PointerEvent) => {
      const body = bodies.find((b) => b.node.contains(event.target as Node))
      if (!body) return
      ;[held.x, held.y] = at(event)
      Object.assign(held, { body, dx: held.x - body.x, dy: held.y - body.y })
      event.preventDefault()
    }
    const move = (event: PointerEvent) => {
      if (held.body) [held.x, held.y] = at(event)
    }
    const up = () => {
      held.body = null
    }
    // The nearer something is to the top of the pile, the further it flies.
    const key = (event: KeyboardEvent) => {
      if (event.target !== root) return
      const shove = { ArrowLeft: [-9, -5], ArrowRight: [9, -5], ArrowUp: [0, -12], ArrowDown: [0, 9], " ": [0, -15] }[event.key]
      if (!shove) return
      event.preventDefault()
      if (event.repeat) return
      bodies.forEach((b, i) => {
        const force = 0.55 + 0.45 * (1 - b.y / root.clientHeight) + seed(i + 3) * 0.25
        b.px = b.x - shove[0] * force - (seed(i + event.timeStamp) - 0.5) * 4
        b.py = b.y - shove[1] * force
        b.spin += (seed(i + event.timeStamp + 7) - 0.5) * 0.12
      })
    }
    let width = 0
    const sizes = new ResizeObserver(() => {
      if (Math.abs(width - root.clientWidth) < 2) return
      width = root.clientWidth
      place()
    })
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      last = 0
      if (visible && !frame) frame = requestAnimationFrame(run)
    })
    sizes.observe(root)
    views.observe(root)
    root.addEventListener("keydown", key)
    root.addEventListener("pointerdown", down)
    addEventListener("pointermove", move)
    addEventListener("pointerup", up)
    addEventListener("pointercancel", up)
    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      views.disconnect()
      root.removeEventListener("keydown", key)
      root.removeEventListener("pointerdown", down)
      removeEventListener("pointermove", move)
      removeEventListener("pointerup", up)
      removeEventListener("pointercancel", up)
    }
  }, [gravity, things.length, still])
  return (
    <div
      ref={box}
      role="group"
      aria-label={still ? label : `${label}. The arrow keys shove them and Space tosses them.`}
      tabIndex={still ? undefined : 0}
      className={cn("relative h-72 w-full overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring", still && "flex flex-wrap content-center justify-center gap-3", className)}
      {...props}
    >
      {things.map((thing, i) => <div key={`${i}${still}`} className={still ? "w-max" : "absolute top-0 left-0 w-max cursor-grab touch-none opacity-0 select-none active:cursor-grabbing"}>{thing}</div>)}
    </div>
  )
}
