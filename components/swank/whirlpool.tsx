import { CanvasStage, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Rings of points that sink into a turning funnel. */
export function Whirlpool({ colors = ["#94a3b8", "#38bdf8", "#818cf8"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time }) => {
      const reach = Math.max(width, height) * 0.62
      for (let ring = 0; ring < 22; ring++) {
        const r = ((ring / 22 - time * speed * 0.03) % 1 + 1) % 1
        const radius = r ** 1.6 * reach
        const drop = (0.07 / (r + 0.07)) * height * 0.7
        const count = Math.floor(24 + r * 110)
        ctx.fillStyle = colors[ring % 3]
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2 + time * speed * (0.12 + 0.12 / (r + 0.2)) + ring
          const front = Math.sin(angle)
          ctx.globalAlpha = Math.min(1, r * 5) * (1 - r * 0.45) * (0.65 + front * 0.35)
          ctx.fillRect(width / 2 + Math.cos(angle) * radius, height * 0.28 + front * radius * 0.32 + drop, 2.2, 2.2)
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
