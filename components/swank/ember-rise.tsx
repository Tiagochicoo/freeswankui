import { CanvasStage, rand, softDot, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Soft sparks that float up, sway and go out. */
export function EmberRise({ colors = ["#f97316", "#fbbf24", "#ef4444"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const glows = colors.map(softDot)
    return ({ ctx, width, height, time, dark }) => {
      if (dark) ctx.globalCompositeOperation = "lighter"
      const t = time * speed
      const heat = ctx.createLinearGradient(0, height, 0, height * 0.35)
      heat.addColorStop(0, `color-mix(in srgb, ${colors[0]} ${dark ? 26 : 16}%, transparent)`)
      heat.addColorStop(1, `color-mix(in srgb, ${colors[0]} 1%, transparent)`)
      ctx.globalAlpha = 0.85 + 0.15 * Math.sin(t * 0.9)
      ctx.fillStyle = heat
      ctx.fillRect(0, height * 0.35, width, height * 0.65)
      const count = Math.min(170, Math.round(width / 6))
      for (let i = 0; i < count; i++) {
        const near = rand(i + 150) ** 4
        const life = (rand(i) + t * (0.025 + rand(i + 50) * 0.05 + near * 0.03)) % 1
        const sway = Math.sin(t * 0.5 + i) * 26 + Math.sin(t * 1.3 + i * 2.7) * 9
        const x = rand(i + 100) * width + sway * life
        const y = height * (1.06 - life * (0.75 + near * 0.5))
        // Small sparks stay sharp. The few close ones are out of focus.
        const size = 0.7 + rand(i + 250) * 1.1 + near * 9
        const alpha = Math.sin(Math.min(1, life * 1.15) * Math.PI) * (0.7 + 0.3 * Math.sin(time * 4 + i * 2)) * (1 - near * 0.65)
        const glow = size * (near > 0.12 ? 2 : 6)
        ctx.globalAlpha = Math.max(0, alpha) * (dark ? 0.75 : 0.6)
        ctx.drawImage(glows[i % 3], x - glow, y - glow, glow * 2, glow * 2)
        if (near > 0.12) continue
        ctx.globalAlpha = Math.max(0, alpha)
        ctx.fillStyle = dark ? `color-mix(in srgb, ${colors[i % 3]} 55%, white)` : colors[i % 3]
        ctx.beginPath()
        ctx.arc(x, y, size * 0.75, 0, 7)
        ctx.fill()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
