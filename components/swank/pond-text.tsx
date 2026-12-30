import * as React from "react"

import { CanvasStage, rand, type Draw } from "@/components/swank/canvas-stage"
import { cn } from "@/lib/utils"

/** A block of type that ripples like water under the pointer. */
export function PondText({ text, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { text: string }) {
  const create = (): Draw => {
    const drops: { x: number; y: number; born: number }[] = []
    let [lastX, lastY, next] = [0, 0, 0]
    const letters = [...(text.trim() + " ")]
    return ({ ctx, width, height, time, pointer, color }) => {
      const [w, h] = [8.4, 17]
      if (pointer.over && Math.hypot(pointer.x - lastX, pointer.y - lastY) > 26) {
        ;[lastX, lastY] = [pointer.x, pointer.y]
        drops.push({ x: lastX, y: lastY, born: time })
      } else if (time > next) {
        next = time + 2.2
        drops.push({ x: rand(Math.floor(time)) * width, y: rand(Math.floor(time) + 9) * height, born: time < 7 ? time - 0.6 : time })
      }
      while (drops.length > 14 || (drops[0] && time - drops[0].born > 2.5)) drops.shift()
      ctx.font = "13px ui-monospace, monospace"
      ctx.fillStyle = color
      let i = 0
      for (let y = h; y < height; y += h) {
        for (let x = 4; x < width - 6; x += w, i++) {
          let [dx, dy, lift] = [0, 0, 0]
          for (const drop of drops) {
            const [ax, ay] = [x - drop.x, y - drop.y]
            const far = Math.hypot(ax, ay) || 1
            const age = time - drop.born
            const front = far - age * 170
            if (Math.abs(front) > 60) continue
            const force = Math.sin(front / 11) * Math.exp(-((front / 28) ** 2)) * Math.exp(-age * 1.3)
            dx += (ax / far) * force * 8
            dy += (ay / far) * force * 8
            lift += Math.abs(force)
          }
          ctx.globalAlpha = Math.min(1, 0.22 + lift * 1.2)
          ctx.fillText(letters[i % letters.length], x + dx, y + dy)
        }
      }
    }
  }
  return (
    <div className={cn("relative h-72 w-full overflow-hidden", className)} {...props}>
      <span className="sr-only">{text}</span>
      <CanvasStage key={text} create={create} />
    </div>
  )
}
