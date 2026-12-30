import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Soft sparks that float up, sway and go out. */
export function EmberRise({ colors = ["#f97316", "#fbbf24", "#ef4444"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time, dark }) => {
      for (let i = 0; i < 90; i++) {
        const life = (rand(i) + time * speed * (0.03 + rand(i + 50) * 0.07)) % 1
        const x = rand(i + 100) * width + Math.sin(time * speed * 0.7 + i) * 18 * life
        const y = height * (1.05 - life * 1.15)
        const size = 1 + rand(i + 150) ** 3 * 4
        const alpha = Math.sin(life * Math.PI) * (0.6 + 0.4 * Math.sin(time * 3 + i * 2))
        ctx.fillStyle = colors[i % 3]
        ctx.globalAlpha = alpha * (dark ? 0.16 : 0.13)
        ctx.beginPath()
        ctx.arc(x, y, size * 3.5, 0, 7)
        ctx.fill()
        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.arc(x, y, size, 0, 7)
        ctx.fill()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
