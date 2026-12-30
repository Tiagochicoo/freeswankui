import { CanvasStage, rand, wander, type Draw } from "@/components/swank/canvas-stage"

/** Fine glowing dust that hangs in the air behind the pointer. */
export function DustTrail({ colors = ["#fbbf24", "#f472b6", "#a78bfa"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const dust: { x: number; y: number; vx: number; vy: number; life: number; size: number; color: string }[] = []
    let [n, last] = [0, null as { x: number; y: number } | null]
    return (frame) => {
      const { ctx, delta } = frame
      const at = wander(frame, idle)
      if (at && last && delta) {
        const [dx, dy] = [at.x - last.x, at.y - last.y]
        const count = Math.min(14, Math.ceil(Math.hypot(dx, dy) / 3))
        for (let i = 0; i < count; i++) {
          const angle = rand(++n) * 7
          const push = rand(n + 0.3) * 34
          dust.push({ x: last.x + (dx * i) / count, y: last.y + (dy * i) / count, vx: Math.cos(angle) * push + dx * 4, vy: Math.sin(angle) * push + dy * 4, life: 1, size: 0.6 + rand(n + 0.7) ** 3 * 2.6, color: colors[n % colors.length] })
        }
      }
      last = at
      if (dust.length > 700) dust.splice(0, dust.length - 700)
      for (let i = dust.length - 1; i >= 0; i--) {
        const d = dust[i]
        d.life -= delta * 0.75
        if (d.life <= 0) {
          dust.splice(i, 1)
          continue
        }
        const drag = Math.exp(-delta * 2.6)
        d.vx *= drag
        d.vy = d.vy * drag + 10 * delta
        d.x += d.vx * delta
        d.y += d.vy * delta
        ctx.fillStyle = d.color
        ctx.globalAlpha = d.life * 0.18
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.size * 3, 0, 7)
        ctx.fill()
        ctx.globalAlpha = d.life
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.size, 0, 7)
        ctx.fill()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${idle}`} create={create} className={className} />
}
