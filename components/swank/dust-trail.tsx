import { CanvasStage, rand, softDot, wander, type Draw } from "@/components/swank/canvas-stage"

/** Fine glowing dust that hangs in the air behind the pointer. */
export function DustTrail({ colors = ["#fbbf24", "#f472b6", "#a78bfa"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const glows = colors.map(softDot)
    const dust: { x: number; y: number; vx: number; vy: number; life: number; fade: number; size: number; kind: number }[] = []
    let [n, last] = [0, null as { x: number; y: number } | null]
    return (frame) => {
      const { ctx, delta, dark } = frame
      const at = wander(frame, idle)
      if (at && last && delta) {
        const [dx, dy] = [at.x - last.x, at.y - last.y]
        const count = Math.min(26, Math.ceil(Math.hypot(dx, dy) / 1.6))
        for (let i = 0; i < count; i++) {
          const angle = rand(++n) * 7
          const push = rand(n + 0.3) ** 2 * 46
          dust.push({ x: last.x + (dx * i) / count, y: last.y + (dy * i) / count, vx: Math.cos(angle) * push + dx * 3, vy: Math.sin(angle) * push + dy * 3, life: 1, fade: 0.45 + rand(n + 0.9) * 0.7, size: 0.4 + rand(n + 0.7) ** 5 * 2.2, kind: n % colors.length })
        }
      }
      last = at
      if (dust.length > 900) dust.splice(0, dust.length - 900)
      if (dark) ctx.globalCompositeOperation = "lighter"
      if (at) {
        ctx.globalAlpha = dark ? 0.4 : 0.25
        ctx.drawImage(glows[0], at.x - 34, at.y - 34, 68, 68)
      }
      for (let i = dust.length - 1; i >= 0; i--) {
        const d = dust[i]
        d.life -= delta * d.fade
        if (d.life <= 0) {
          dust.splice(i, 1)
          continue
        }
        const drag = Math.exp(-delta * 2.4)
        d.vx *= drag
        d.vy = d.vy * drag + 9 * delta
        d.x += d.vx * delta
        d.y += d.vy * delta
        // Each grain catches the light now and then.
        const shine = d.life * (0.65 + 0.35 * Math.sin(d.life * 26 + d.kind * 2 + d.size * 9))
        const glow = d.size * 6
        ctx.globalAlpha = shine * (dark ? 0.55 : 0.4)
        ctx.drawImage(glows[d.kind], d.x - glow, d.y - glow, glow * 2, glow * 2)
        ctx.globalAlpha = shine
        ctx.fillStyle = dark ? `color-mix(in srgb, ${colors[d.kind]} 45%, white)` : colors[d.kind]
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.size, 0, 7)
        ctx.fill()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${idle}`} create={create} className={className} />
}
