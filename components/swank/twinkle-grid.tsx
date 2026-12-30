import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Small squares that fade in and out, thicker toward one side. */
export function TwinkleGrid({ colors = ["#6366f1", "#8b5cf6", "#d946ef"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time }) => {
      const gap = 9
      for (let row = 0; row * gap < height; row++) {
        for (let col = 0; col * gap < width; col++) {
          const seed = row * 197 + col
          const side = (col * gap) / width
          if (rand(seed) > side ** 1.4 * 1.1) continue
          const blink = Math.sin(time * speed * (0.5 + rand(seed + 9) * 1.6) + rand(seed + 5) * 40)
          if (blink < -0.2) continue
          ctx.fillStyle = colors[Math.floor(rand(seed + 3) * 3)]
          ctx.globalAlpha = (0.15 + blink * 0.85 + 0.05) * (0.3 + side * 0.7)
          ctx.fillRect(col * gap, row * gap, gap - 3, gap - 3)
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
