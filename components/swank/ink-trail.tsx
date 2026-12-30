import { CanvasStage, rand, wander, type Draw } from "@/components/swank/canvas-stage"

/** Drops of ink that bloom on the paper and dry. */
export function InkTrail({ colors = ["#3b82f6", "#8b5cf6", "#ec4899"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const drops: { x: number; y: number; age: number; size: number; color: string; seed: number }[] = []
    let [n, last] = [0, { x: -99, y: -99 }]
    return (frame) => {
      const { ctx, delta } = frame
      const at = wander(frame, idle)
      if (at && Math.hypot(at.x - last.x, at.y - last.y) > 15) {
        last = at
        drops.push({ ...at, age: 0, size: 24 + rand(++n) * 34, color: colors[Math.floor(n / 9) % colors.length], seed: n })
      }
      while (drops.length > 90) drops.shift()
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i]
        d.age += delta / 2.2
        if (d.age >= 1) {
          drops.splice(i, 1)
          continue
        }
        const radius = d.size * (0.3 + 0.7 * (1 - (1 - d.age) ** 3))
        const fill = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, radius)
        fill.addColorStop(0, d.color)
        fill.addColorStop(0.7, d.color)
        fill.addColorStop(1, "transparent")
        ctx.fillStyle = fill
        ctx.globalAlpha = (1 - d.age) ** 1.5 * 0.34
        ctx.beginPath()
        for (let a = 0; a < 16; a++) {
          const angle = (a / 16) * Math.PI * 2
          const r = radius * (0.85 + rand(d.seed * 16 + a) * 0.2)
          ctx.lineTo(d.x + Math.cos(angle) * r, d.y + Math.sin(angle) * r)
        }
        ctx.fill()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${idle}`} create={create} className={className} />
}
