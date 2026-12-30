import * as React from "react"

import { CanvasStage, toRgb, type Draw } from "@/components/swank/canvas-stage"
import { cn } from "@/lib/utils"

/** Your word raised in rows of small pins. Pressing on the pins leaves a dent. */
export function PinBoard({ text, colors = ["#71717a", "#6366f1"], className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { text: string; colors?: [string, string] }) {
  const create = (): Draw => {
    const gap = 9
    let key = ""
    let mask: Uint8ClampedArray | null = null
    const lift: number[] = []
    const [low, high] = colors.map(toRgb)
    return ({ ctx, width, height, time, delta, pointer, still }) => {
      const [cols, rows] = [Math.floor(width / gap), Math.floor(height / gap)]
      if (key !== `${cols},${rows}`) {
        key = `${cols},${rows}`
        const canvas = Object.assign(document.createElement("canvas"), { width: Math.max(1, cols), height: Math.max(1, rows) })
        const ink = canvas.getContext("2d", { willReadFrequently: true })!
        const family = getComputedStyle(ctx.canvas).fontFamily
        ink.font = `800 ${rows * 0.7}px ${family}`
        ink.font = `800 ${rows * 0.7 * Math.min(1, (cols * 0.86) / ink.measureText(text).width)}px ${family}`
        ink.textAlign = "center"
        ink.textBaseline = "middle"
        ink.fillText(text, cols / 2, rows / 2)
        mask = ink.getImageData(0, 0, canvas.width, canvas.height).data
        lift.length = 0
      }
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = row * cols + col
          const [x, y] = [(col + 0.5) * gap + (width % gap) / 2, (row + 0.5) * gap + (height % gap) / 2]
          let goal = (mask![i * 4 + 3] / 255) * 0.85 + 0.06 + 0.05 * Math.sin(col * 0.2 + row * 0.15 + time * 1.4)
          if (pointer.over) goal += (0.75 - goal) * Math.exp(-((pointer.x - x) ** 2 + (pointer.y - y) ** 2) / 1500) * 1.2
          const now = (lift[i] = still ? goal : (lift[i] ?? 0) + (goal - (lift[i] ?? 0)) * Math.min(1, delta * 7))
          const up = now * 7
          ctx.globalAlpha = 0.16
          ctx.fillStyle = "#000"
          ctx.beginPath()
          ctx.arc(x + up * 0.5, y + up * 0.7, 3.1, 0, 7)
          ctx.fill()
          ctx.globalAlpha = 0.3 + now * 0.7
          const mix = low.map((from, c) => Math.round((from + (high[c] - from) * now) * 255 * (0.85 + now * 0.25)))
          ctx.fillStyle = `rgb(${mix.join()})`
          ctx.beginPath()
          ctx.arc(x - up * 0.25, y - up * 0.5, 2.7 + now * 1, 0, 7)
          ctx.fill()
          if (now > 0.3) {
            ctx.globalAlpha = now * 0.6
            ctx.fillStyle = "#fff"
            ctx.beginPath()
            ctx.arc(x - up * 0.25 - 1, y - up * 0.5 - 1.1, 0.9, 0, 7)
            ctx.fill()
          }
        }
      }
    }
  }
  return (
    <div role="img" aria-label={text} className={cn("relative h-64 w-full overflow-hidden rounded-2xl bg-muted/50 ring-1 ring-border", className)} {...props}>
      <CanvasStage key={text + colors.join()} create={create} />
    </div>
  )
}
