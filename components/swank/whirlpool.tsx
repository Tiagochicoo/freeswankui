import { CanvasStage, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Rings of points that sink into a turning funnel. */
export function Whirlpool({ colors = ["#94a3b8", "#38bdf8", "#818cf8"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time }) => {
      const reach = Math.max(width, height) * 0.66
      const rings = 30
      for (let ring = 0; ring < rings; ring++) {
        const r = ((ring / rings - time * speed * 0.018) % 1 + 1) % 1
        const radius = 5 + r ** 1.7 * reach
        const drop = Math.min(0.62, 0.05 / (r + 0.055)) * height
        const count = Math.floor(26 + r * 130)
        ctx.fillStyle = colors[ring % 3]
        // Rings appear at the rim and are gone before they reach the bottom of the funnel.
        // A ring turns faster the deeper it sinks. The turn comes from the depth alone, so the pace is the same after an hour.
        const shown = Math.min(1, Math.max(0, r - 0.07) * 9) * Math.min(1, (1 - r) * 5)
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2 + time * speed * 0.05 - Math.log(r + 0.2) * 3.9 + ring
          const front = Math.sin(angle)
          ctx.globalAlpha = shown * (0.62 + front * 0.38)
          ctx.beginPath()
          ctx.arc(width / 2 + Math.cos(angle) * radius, height * 0.3 + front * radius * 0.32 + drop, 0.8 + (front + 1) * 0.35, 0, 7)
          ctx.fill()
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
