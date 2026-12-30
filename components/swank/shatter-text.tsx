import * as React from "react"

import { CanvasStage, rand, type Draw } from "@/components/swank/canvas-stage"
import { cn } from "@/lib/utils"

type Shard = { points: [number, number][]; cx: number; cy: number; x: number; y: number; turn: number; vx: number; vy: number; vt: number }

/** Lettering that cracks into shards when clicked and mends itself a moment later. */
export function ShatterText({ text, className, ...props }: Omit<React.ComponentProps<"button">, "children"> & { text: string }) {
  const hit = React.useRef<{ x: number; y: number } | null>(null)
  const create = (): Draw => {
    let key = ""
    let word: HTMLCanvasElement | null = null
    let shards: Shard[] = []
    let since = 99
    let reach = 0
    return ({ ctx, width, height, delta, color, still }) => {
      const scale = ctx.canvas.width / width
      const now = [width, height, color, scale].join()
      if (key !== now) {
        key = now
        word = Object.assign(document.createElement("canvas"), { width: ctx.canvas.width, height: ctx.canvas.height })
        const ink = word.getContext("2d")!
        const style = getComputedStyle(ctx.canvas)
        const size = parseFloat(style.fontSize)
        ink.scale(scale, scale)
        ink.font = `700 ${size}px ${style.fontFamily}`
        ink.font = `700 ${size * Math.min(1, (width * 0.82) / ink.measureText(text).width)}px ${style.fontFamily}`
        ink.textAlign = "center"
        ink.textBaseline = "middle"
        ink.fillStyle = color
        ink.fillText(text, width / 2, height / 2)
        const cell = Math.max(22, size / 4)
        reach = cell * 1.1
        const [cols, rows] = [Math.ceil(width / cell), Math.ceil(height / cell)]
        const corner = (c: number, r: number): [number, number] => [(c + (rand(c * 31 + r) - 0.5) * 0.7) * cell, (r + (rand(c * 17 + r * 57) - 0.5) * 0.7) * cell]
        shards = []
        for (let r = -1; r <= rows; r++) for (let c = -1; c <= cols; c++) {
          const [a, b, d, e] = [corner(c, r), corner(c + 1, r), corner(c, r + 1), corner(c + 1, r + 1)]
          for (const points of [[a, b, d], [b, e, d]] as [number, number][][]) {
            const [cx, cy] = [(points[0][0] + points[1][0] + points[2][0]) / 3, (points[0][1] + points[1][1] + points[2][1]) / 3]
            shards.push({ points, cx, cy, x: 0, y: 0, turn: 0, vx: 0, vy: 0, vt: 0 })
          }
        }
      }
      if (hit.current && !still) {
        const { x, y } = hit.current
        shards.forEach((s, i) => {
          const [dx, dy] = [s.cx - x * width, s.cy - y * height]
          const far = Math.hypot(dx, dy) + 20
          const force = (130 + rand(i) * 260) * Math.exp(-far / 420)
          s.vx = (dx / far) * force
          s.vy = (dy / far) * force - 70
          s.vt = (rand(i + 7) - 0.5) * 14
        })
        since = 0
      }
      hit.current = null
      since += delta
      if (since > 4 || still) {
        ctx.drawImage(word!, 0, 0, width, height)
        return
      }
      for (const s of shards) {
        if (since < 1) {
          s.vy += 340 * delta
          s.x += s.vx * delta
          s.y += s.vy * delta
          s.turn += s.vt * delta
        } else {
          const back = Math.exp(-delta * 5)
          s.x *= back
          s.y *= back
          s.turn *= back
        }
        // Shards slow down as they near an edge, so none is ever cut off by the box.
        const near = (away: number, from: number, size: number) => {
          const room = Math.max(1, (away < 0 ? from : size - from) - reach)
          return Math.tanh(away / room) * room
        }
        ctx.save()
        ctx.translate(s.cx + near(s.x, s.cx, width), s.cy + near(s.y, s.cy, height))
        ctx.rotate(s.turn)
        ctx.translate(-s.cx, -s.cy)
        ctx.beginPath()
        s.points.forEach(([x, y]) => ctx.lineTo(x, y))
        ctx.closePath()
        ctx.clip()
        const [left, top] = [Math.min(...s.points.map((p) => p[0])), Math.min(...s.points.map((p) => p[1]))]
        const [w, h] = [Math.max(...s.points.map((p) => p[0])) - left, Math.max(...s.points.map((p) => p[1])) - top]
        ctx.drawImage(word!, left * scale, top * scale, w * scale, h * scale, left, top, w, h)
        ctx.restore()
      }
    }
  }
  return (
    <button
      type="button"
      aria-label={text}
      className={cn("relative block h-48 w-full cursor-pointer rounded-xl text-8xl outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        hit.current = event.detail ? { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height } : { x: 0.5, y: 0.5 }
      }}
      {...props}
    >
      <CanvasStage key={text} create={create} />
    </button>
  )
}
