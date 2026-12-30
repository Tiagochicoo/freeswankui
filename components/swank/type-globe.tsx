import * as React from "react"

import { CanvasStage, type Draw } from "@/components/swank/canvas-stage"
import { cn } from "@/lib/utils"

/** A ball made only of repeated words, which you can turn by hand. */
export function TypeGlobe({ text, rings = 9, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { text: string; rings?: number }) {
  const create = (): Draw => {
    let [turn, pace, lastX, held] = [0.4, 0.35, 0, false]
    return ({ ctx, width, height, delta, pointer, color }) => {
      const radius = Math.min(width, height) * 0.44
      if (pointer.down) {
        if (held) pace = delta ? (pointer.x - lastX) / radius / delta : 0
        held = true
      } else {
        held = false
        pace += (0.35 - pace) * Math.min(1, delta * 1.2)
      }
      lastX = pointer.x
      turn += pace * delta
      const size = (radius * 2) / rings / 1.25
      const family = getComputedStyle(ctx.canvas).fontFamily
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillStyle = color
      ctx.font = `700 ${size}px ${family}`
      ctx.translate(width / 2, height / 2)
      ctx.rotate(-0.28)
      const unit = [...(text.trim() + "  ·  ")]
      // Each letter takes its own width, so an I sits as close to its neighbor as an M does.
      const widths = unit.map((letter) => ctx.measureText(letter).width * 1.04)
      const long = widths.reduce((sum, width) => sum + width, 0) / radius
      for (let ring = 0; ring < rings; ring++) {
        const lat = ((ring + 0.5) / rings - 0.5) * Math.PI * 0.92
        const [y, wide] = [Math.sin(lat), Math.cos(lat)]
        const turns = Math.max(1, Math.round((Math.PI * 2 * wide) / long))
        const squeeze = (Math.PI * 2) / (turns * long * radius)
        let at = 0
        for (let i = 0; i < turns * unit.length; i++) {
          const width = widths[i % unit.length]
          const angle = (at + width / 2) * squeeze + turn * (ring % 2 ? 1 : 0.75) + ring * 1.7
          at += width
          const front = Math.cos(angle)
          if (front < -0.15) continue
          ctx.save()
          ctx.globalAlpha = Math.max(0.03, front) ** 0.8
          ctx.translate(Math.sin(angle) * wide * radius, y * radius)
          ctx.scale(Math.max(0.05, front) * Math.min(1.15, squeeze * radius * wide), Math.max(0.35, wide))
          ctx.fillText(unit[i % unit.length], 0, 0)
          ctx.restore()
        }
      }
    }
  }
  return (
    <div role="img" aria-label={text} className={cn("relative aspect-square w-full max-w-80 cursor-grab touch-pan-y select-none active:cursor-grabbing", className)} {...props}>
      <CanvasStage key={text + rings} create={create} />
    </div>
  )
}
