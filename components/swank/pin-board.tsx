import * as React from "react"

import { CanvasStage, toRgb, type Draw } from "@/components/swank/canvas-stage"
import { cn } from "@/lib/utils"

const levels = 24

/** One steel pin per height, drawn once: a longer shaft, a wider shadow and a warmer color the further it stands out. */
function castPins(gap: number, scale: number, low: number[], high: number[], dark: boolean) {
  const size = gap * 3
  return Array.from({ length: levels }, (_, level) => {
    const lift = level / (levels - 1)
    const pin = Object.assign(document.createElement("canvas"), { width: size * scale, height: size * scale })
    const ctx = pin.getContext("2d")!
    ctx.scale(scale, scale)
    const base = size / 2
    const [x, y] = [base - lift * gap * 0.3, base - lift * gap * 0.62]
    const radius = gap * (0.4 + lift * 0.09)
    const mix = (light: number) => `rgb(${low.map((from, c) => Math.round(Math.max(0, Math.min(1, (from + (high[c] - from) * Math.min(1, lift * 1.25)) * light)) * 255)).join()})`
    // Shadow on the board, away from the light.
    const shadow = ctx.createRadialGradient(base + lift * gap * 0.55, base + lift * gap * 0.75, 0, base + lift * gap * 0.55, base + lift * gap * 0.75, gap * (0.6 + lift * 0.35))
    shadow.addColorStop(0, `rgb(0 0 0 / ${dark ? 0.75 : 0.3 + lift * 0.12})`)
    shadow.addColorStop(1, "rgb(0 0 0 / 0)")
    ctx.fillStyle = shadow
    ctx.fillRect(0, 0, size, size)
    // The shaft.
    ctx.strokeStyle = mix(0.5)
    ctx.lineWidth = radius * 1.5
    ctx.lineCap = "round"
    ctx.beginPath()
    ctx.moveTo(base, base)
    ctx.lineTo(x, y)
    ctx.stroke()
    // The round head, lit from the top left.
    const head = ctx.createRadialGradient(x - radius * 0.4, y - radius * 0.45, radius * 0.05, x, y, radius)
    head.addColorStop(0, mix(2.4))
    head.addColorStop(0.35, mix(1.3))
    head.addColorStop(0.8, mix(0.82))
    head.addColorStop(1, mix(0.55))
    ctx.fillStyle = head
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, 7)
    ctx.fill()
    ctx.fillStyle = `rgb(255 255 255 / ${0.35 + lift * 0.55})`
    ctx.beginPath()
    ctx.arc(x - radius * 0.36, y - radius * 0.42, radius * 0.2, 0, 7)
    ctx.fill()
    return pin
  })
}

/** Your word raised in rows of small steel pins. The pins follow the pointer, and pressing leaves a dent. */
export function PinBoard({ text, colors = ["#a1a1aa", "#6366f1"], gap = 10, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { text: string; colors?: [string, string]; /** Distance between pins in pixels. */ gap?: number }) {
  const create = (): Draw => {
    let key = ""
    let mask: Uint8ClampedArray | null = null
    let pins: HTMLCanvasElement[] = []
    const lift: number[] = []
    const [low, high] = colors.map(toRgb)
    return ({ ctx, width, height, time, delta, pointer, dark, still }) => {
      const [cols, rows] = [Math.floor(width / gap), Math.floor(height / gap)]
      if (key !== `${cols},${rows},${dark}`) {
        key = `${cols},${rows},${dark}`
        pins = castPins(gap, Math.min(devicePixelRatio || 1, 2), dark ? low.map((part) => part * 0.42) : low, high, dark)
        // Sampled at four times the size, so round letters stay round.
        const fine = 4
        const canvas = Object.assign(document.createElement("canvas"), { width: Math.max(1, cols * fine), height: Math.max(1, rows * fine) })
        const ink = canvas.getContext("2d", { willReadFrequently: true })!
        const family = getComputedStyle(ctx.canvas).fontFamily
        const tall = rows * fine * 0.72
        ink.font = `800 ${tall}px ${family}`
        ink.font = `800 ${tall * Math.min(1, (cols * fine * 0.88) / ink.measureText(text).width)}px ${family}`
        ink.textAlign = "center"
        ink.textBaseline = "alphabetic"
        const { actualBoundingBoxAscent: up, actualBoundingBoxDescent: down } = ink.measureText(text)
        ink.fillText(text, canvas.width / 2, canvas.height / 2 + (up - down) / 2)
        const small = Object.assign(document.createElement("canvas"), { width: Math.max(1, cols), height: Math.max(1, rows) })
        const read = small.getContext("2d", { willReadFrequently: true })!
        read.drawImage(canvas, 0, 0, small.width, small.height)
        mask = read.getImageData(0, 0, small.width, small.height).data
        lift.length = 0
      }
      const [left, top] = [(width - cols * gap) / 2, (height - rows * gap) / 2]
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = row * cols + col
          const [x, y] = [left + (col + 0.5) * gap, top + (row + 0.5) * gap]
          let goal = (mask![i * 4 + 3] / 255) * 0.86 + 0.05 + 0.05 * Math.sin(col * 0.2 + row * 0.15 + time * 1.4)
          if (pointer.over) goal += ((pointer.down ? 0 : 0.8) - goal) * Math.min(1, Math.exp(-((pointer.x - x) ** 2 + (pointer.y - y) ** 2) / (pointer.down ? 2600 : 1500)) * 1.2)
          const now = (lift[i] = still ? goal : (lift[i] ?? 0) + (goal - (lift[i] ?? 0)) * Math.min(1, delta * (pointer.down ? 14 : 7)))
          ctx.drawImage(pins[Math.max(0, Math.min(levels - 1, Math.round(now * (levels - 1))))], x - gap * 1.5, y - gap * 1.5, gap * 3, gap * 3)
        }
      }
    }
  }
  return (
    <div role="img" aria-label={text} className={cn("relative h-64 w-full overflow-hidden rounded-2xl bg-linear-to-b from-[#e8e8eb] to-[#d6d6db] shadow-[inset_0_2px_6px_rgb(0_0_0/0.18),0_1px_0_white] ring-1 ring-black/12 dark:from-[#141416] dark:to-[#0c0c0e] dark:shadow-[inset_0_2px_8px_black] dark:ring-white/12", className)} {...props}>
      <CanvasStage key={text + colors.join() + gap} create={create} />
    </div>
  )
}
