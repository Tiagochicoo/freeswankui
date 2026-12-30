import { CanvasStage, rand, wander, type Draw } from "@/components/swank/canvas-stage"

/** Characters that drop from the pointer and change as they fade. */
export function GlyphTrail({ colors = ["#10b981", "#22d3ee"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const glyphs = "<>/{}[]=+*#%&$?!01"
    const marks: { x: number; y: number; life: number; seed: number }[] = []
    let [n, last] = [0, { x: -99, y: -99 }]
    return (frame) => {
      const { ctx, delta, time } = frame
      const at = wander(frame, idle)
      if (at && Math.hypot(at.x - last.x, at.y - last.y) > 9) {
        last = at
        for (let i = 0; i < 2; i++) marks.push({ x: at.x + (rand(++n) - 0.5) * 34, y: at.y + (rand(n + 0.5) - 0.5) * 34, life: 1, seed: n })
      }
      ctx.font = "600 15px ui-monospace, monospace"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      for (let i = marks.length - 1; i >= 0; i--) {
        const m = marks[i]
        m.life -= delta * 0.8
        m.y += delta * 16
        if (m.life <= 0) {
          marks.splice(i, 1)
          continue
        }
        ctx.globalAlpha = m.life
        ctx.fillStyle = colors[m.seed % colors.length]
        ctx.fillText(glyphs[Math.floor(rand(m.seed + Math.floor(time * 7)) * glyphs.length)], m.x, m.y)
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${idle}`} create={create} className={className} />
}
