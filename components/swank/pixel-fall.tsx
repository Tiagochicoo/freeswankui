import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Square streaks that drop down the screen in steps. */
export function PixelFall({ colors = ["#ec4899", "#a855f7", "#6366f1"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time }) => {
      const size = 6
      for (let col = 0; col < width / size; col++) {
        if (rand(col + 5) < 0.45) continue
        const tail = 5 + Math.floor(rand(col) * 14)
        const rows = height / size + tail
        const head = Math.floor((rand(col + 30) * rows * 3 + time * speed * (8 + rand(col + 60) * 22)) % rows)
        ctx.fillStyle = colors[Math.floor(rand(col + 90) * 3)]
        for (let i = 0; i < tail; i++) {
          ctx.globalAlpha = (1 - i / tail) ** 1.6 * (0.4 + rand(col + 120) * 0.6)
          ctx.fillRect(col * size, (head - i) * size, size - 1.5, size - 1.5)
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
