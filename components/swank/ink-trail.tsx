import { CanvasStage, between, rand, softDot, wander, type Draw } from "@/components/swank/canvas-stage"

/** Drops of ink that bloom on the paper and dry. */
export function InkTrail({ colors = ["#3b82f6", "#8b5cf6", "#ec4899"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const glows = colors.map(softDot)
    const drops: { x: number; y: number; age: number; size: number; kind: number; seed: number }[] = []
    let [n, last] = [0, null as { x: number; y: number } | null]
    const drop = (x: number, y: number) => {
      const loose = rand(++n + 0.5) ** 3 * 26
      const angle = rand(n) * 7
      drops.push({ x: x + Math.cos(angle) * loose, y: y + Math.sin(angle) * loose, age: 0, size: 26 + rand(n + 0.2) ** 2 * 62, kind: Math.floor(n / 16) % colors.length, seed: n })
    }
    return (frame) => {
      const { ctx, delta, dark } = frame
      const at = wander(frame, idle)
      if (at) {
        last ??= at
        if (between(last, at, 11, drop)) last = at
      } else last = null
      while (drops.length > 170) drops.shift()
      ctx.globalCompositeOperation = dark ? "screen" : "multiply"
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i]
        d.age += delta / 2.6
        if (d.age >= 1) {
          drops.splice(i, 1)
          continue
        }
        // Ink runs out fast, then slows as the paper takes it up. No drop is a perfect circle.
        const radius = d.size * (0.25 + 0.75 * (1 - (1 - d.age) ** 4))
        ctx.save()
        ctx.translate(d.x, d.y)
        ctx.rotate(rand(d.seed) * 6)
        ctx.scale(1, 0.72 + rand(d.seed + 0.7) * 0.28)
        ctx.globalAlpha = (1 - d.age) ** 1.4 * (dark ? 0.5 : 0.42)
        ctx.drawImage(glows[d.kind], -radius * 1.5, -radius * 1.5, radius * 3, radius * 3)
        ctx.globalAlpha *= 0.55
        ctx.fillStyle = colors[d.kind]
        ctx.beginPath()
        for (let a = 0; a <= 14; a++) {
          const turn = (a / 14) * Math.PI * 2
          const reach = (k: number) => radius * 0.42 * (0.82 + rand(d.seed * 16 + (k % 14)) * 0.36)
          const half = turn + Math.PI / 14
          const mid = (reach(a) + reach(a + 1)) / 2
          // Curves through the middle of each side keep the rim soft.
          ctx.quadraticCurveTo(Math.cos(turn) * reach(a), Math.sin(turn) * reach(a), Math.cos(half) * mid, Math.sin(half) * mid)
        }
        ctx.fill()
        ctx.restore()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${idle}`} create={create} className={className} />
}
