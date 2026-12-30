import * as React from "react"

import { CanvasStage, rand, type Draw } from "@/components/swank/canvas-stage"
import { cn } from "@/lib/utils"

/** The filled pixels of a word, as points with their distance from the left. */
function sample(text: string, font: string, width: number, height: number, gap: number) {
  const canvas = Object.assign(document.createElement("canvas"), { width: Math.max(1, width), height: Math.max(1, height) })
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!
  const [, size, family] = font.match(/([\d.]+)px (.*)/) ?? ["", "64", "sans-serif"]
  ctx.font = `700 ${size}px ${family}`
  const fit = Math.min(1, (width * 0.92) / ctx.measureText(text).width)
  ctx.font = `700 ${Number(size) * fit}px ${family}`
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(text, width / 2, height / 2)
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
  const points: [number, number][] = []
  for (let y = 0; y < height; y += gap) for (let x = 0; x < width; x += gap) if (data[(Math.floor(y) * canvas.width + Math.floor(x)) * 4 + 3] > 120) points.push([x, y])
  return points
}

/** Pours a word out of colored sand. The mouse pushes a gap in it that closes again. */
export function GrainText({ text, colors = ["#6366f1", "#ec4899"], grain = 3, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { text: string; colors?: [string, string]; grain?: number }) {
  const create = (): Draw => {
    let key = ""
    let grains: { hx: number; hy: number; x: number; y: number; vx: number; vy: number; paint: [string, string]; size: number; shade: number }[] = []
    return ({ ctx, width, height, delta, pointer, dark, still }) => {
      const now = [width, height].join()
      if (key !== now) {
        key = now
        const style = getComputedStyle(ctx.canvas)
        grains = sample(text, `${style.fontSize} ${style.fontFamily}`, width, height, grain).map(([left, top], i) => {
          // Off the grid by a hair, in mixed sizes and shades, like real sand.
          const [hx, hy] = [left + (rand(i + 31) - 0.5) * grain * 0.9, top + (rand(i + 57) - 0.5) * grain * 0.9]
          const angle = rand(i) * 7
          const from = still ? 0 : 60 + rand(i + 9) * 160
          const color = `color-mix(in oklab, ${colors[1]} ${Math.round((hx / width) * 20) * 5}%, ${colors[0]})`
          return { hx, hy, x: hx + Math.cos(angle) * from, y: hy + Math.sin(angle) * from, vx: 0, vy: 0, paint: [color, `color-mix(in oklab, ${color}, white ${rand(i + 13) > 0.8 ? 60 : 24}%)`], size: grain * (0.3 + rand(i + 3) ** 2 * 0.3), shade: rand(i + 71) }
        })
      }
      const pace = delta * 60
      for (const g of grains) {
        if (pointer.over) {
          const [dx, dy] = [g.x - pointer.x, g.y - pointer.y]
          const far = Math.hypot(dx, dy) || 1
          if (far < 70) {
            const push = (1 - far / 70) * 3.2 * pace
            g.vx += (dx / far) * push
            g.vy += (dy / far) * push
          }
        }
        g.vx = (g.vx + (g.hx - g.x) * 0.045 * pace) * 0.86 ** pace
        g.vy = (g.vy + (g.hy - g.y) * 0.045 * pace) * 0.86 ** pace
        g.x += g.vx * pace
        g.y += g.vy * pace
        // Sand on a dark page is lit, with a brighter grain here and there.
        ctx.fillStyle = g.paint[dark ? 1 : 0]
        ctx.globalAlpha = dark ? 0.78 + g.shade * 0.22 : 0.6 + g.shade * 0.4
        ctx.beginPath()
        ctx.arc(g.x, g.y, g.size, 0, 7)
        ctx.fill()
      }
    }
  }
  return (
    <div role="img" aria-label={text} className={cn("relative h-48 w-full text-8xl", className)} {...props}>
      <CanvasStage key={[text, grain, ...colors].join()} create={create} />
    </div>
  )
}
