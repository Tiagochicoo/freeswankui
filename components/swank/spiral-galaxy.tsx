import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Two arms of stars around a warm middle, seen from the side. */
export function SpiralGalaxy({ colors = ["#fcd34d", "#c084fc", "#60a5fa"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time, pointer }) => {
      const reach = Math.min(width * 0.5, height * 0.95)
      const tilt = 0.4 + (pointer.over ? (pointer.y / height - 0.5) * 0.4 : 0)
      for (let i = 0; i < 2200; i++) {
        const r = rand(i) ** 1.5
        const spread = (rand(i + 2000) + rand(i + 4000) - 1) * (0.9 - r * 0.45)
        const angle = (i % 2) * Math.PI + r * 5.2 + spread + time * speed * (0.05 + 0.05 / (r + 0.25))
        const x = Math.cos(angle) * r * reach
        const y = Math.sin(angle) * r * reach
        const lift = (rand(i + 6000) - 0.5) * 26 * Math.exp(-r * 4)
        ctx.fillStyle = colors[r < 0.22 ? 0 : i % 5 < 3 ? 2 : 1]
        ctx.globalAlpha = (0.35 + rand(i + 7000) * 0.65) * (1 - r * 0.3)
        const size = 1 + rand(i + 8000) ** 6 * 2.4
        ctx.fillRect(width / 2 + x * 0.96 + y * 0.28, height / 2 + y * tilt - x * 0.12 + lift, size, size)
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
