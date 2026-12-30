import { CanvasStage, wander, type Draw } from "@/components/swank/canvas-stage"

/** A satin ribbon that twists as it follows the pointer. */
export function StreamerTrail({ colors = ["#6366f1", "#ec4899"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const [front, back] = [colors[0], colors[1 % colors.length]]
    // Satin runs from deep color to a pale highlight, so each side gets a few shades to pick from.
    const shades = [front, back].map((color) => Array.from({ length: 13 }, (_, i) => (i < 7 ? `color-mix(in oklab, ${color} ${64 + i * 6}%, black)` : `color-mix(in oklab, ${color} ${100 - (i - 6) * 11}%, white)`)))
    const spine: { x: number; y: number }[] = []
    let shown = 0
    let last = { x: 0, y: 0 }
    return (frame) => {
      const { ctx, delta, time } = frame
      const at = wander(frame, idle)
      shown += ((at ? 1 : 0) - shown) * Math.min(1, delta * 7)
      if (!at && shown < 0.02) {
        spine.length = 0
        return
      }
      if (at) last = at
      while (spine.length < 54) spine.push({ ...last })
      const pace = Math.min(1, delta * 24)
      spine[0].x += (last.x - spine[0].x) * pace
      spine[0].y += (last.y - spine[0].y) * pace
      for (let i = 1; i < spine.length; i++) {
        const [a, b] = [spine[i - 1], spine[i]]
        const pull = Math.min(1, delta * 34)
        b.x += (a.x - b.x) * pull
        b.y += (a.y - b.y) * pull + delta * 5
      }
      const edge = spine.map((p, i) => {
        const [a, b] = [spine[Math.max(0, i - 2)], spine[Math.min(spine.length - 1, i + 2)]]
        const long = Math.hypot(b.x - a.x, b.y - a.y) || 1
        const turn = i * 0.2 - time * 2.4
        const width = Math.sin(turn) * 15 * Math.sin((i / (spine.length - 1)) ** 0.7 * Math.PI) ** 0.6
        return { x: p.x, y: p.y, nx: (-(b.y - a.y) / long) * width, ny: ((b.x - a.x) / long) * width, width, turn }
      })
      for (let i = edge.length - 1; i > 0; i--) {
        const [a, b] = [edge[i - 1], edge[i]]
        // Flat to the viewer it is bright, near the twist it turns into its own shade.
        const light = Math.abs(Math.sin(b.turn)) * 0.55 + Math.max(0, Math.cos(b.turn * 2 + 2.4)) * 0.45
        ctx.fillStyle = ctx.strokeStyle = shades[b.width > 0 ? 0 : 1][Math.min(12, Math.round(light * 12))]
        ctx.globalAlpha = shown * Math.min(1, (1 - i / edge.length) * 3)
        ctx.lineWidth = 0.7
        ctx.beginPath()
        ctx.moveTo(a.x + a.nx, a.y + a.ny)
        ctx.lineTo(b.x + b.nx, b.y + b.ny)
        ctx.lineTo(b.x - b.nx, b.y - b.ny)
        ctx.lineTo(a.x - a.nx, a.y - a.ny)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${idle}`} create={create} className={className} />
}
