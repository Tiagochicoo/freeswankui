import { CanvasStage, between, rand, wander, type Draw } from "@/components/swank/canvas-stage"

/** Characters that drop from the pointer and change as they fade. */
export function GlyphTrail({ colors = ["#10b981", "#22d3ee"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const glyphs = "<>/{}[]=+*#%&$?!01"
    const marks: { x: number; y: number; life: number; seed: number }[] = []
    let [n, last] = [0, null as { x: number; y: number } | null]
    const size = 15
    return (frame) => {
      const { ctx, delta, time, dark } = frame
      const at = wander(frame, idle)
      if (at) {
        last ??= at
        const step = (x: number, y: number) => {
          for (let i = 0; i < 2; i++) {
            const spread = (rand(++n) + rand(n + 0.3) - 1) * 46
            // Kept on a grid, so characters line up like code and never overlap.
            marks.push({ x: Math.round((x + spread) / size) * size, y: Math.round((y + (rand(n + 0.5) - 0.5) * 46) / 18) * 18, life: 1, seed: n })
          }
        }
        if (between(last, at, 12, step)) last = at
      } else last = null
      if (marks.length > 260) marks.splice(0, marks.length - 260)
      ctx.font = "600 14px ui-monospace, monospace"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      const taken = new Set<string>()
      for (let i = marks.length - 1; i >= 0; i--) {
        const m = marks[i]
        m.life -= delta * (0.5 + rand(m.seed + 0.8) * 0.5)
        const spot = `${m.x},${m.y}`
        if (m.life <= 0 || taken.has(spot)) {
          marks.splice(i, 1)
          continue
        }
        taken.add(spot)
        ctx.globalAlpha = Math.min(1, m.life * 1.3)
        const tint = colors[m.seed % colors.length]
        ctx.fillStyle = m.life > 0.86 ? `color-mix(in oklab, ${tint} 45%, ${dark ? "white" : "black"})` : tint
        ctx.fillText(glyphs[Math.floor(rand(m.seed + Math.floor(time * (3 + m.life * 9))) * glyphs.length)], m.x, m.y + (1 - m.life) ** 2 * 22)
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${idle}`} create={create} className={className} />
}
