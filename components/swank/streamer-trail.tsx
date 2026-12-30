import { CanvasStage, wander, type Draw } from "@/components/swank/canvas-stage"

/** A satin ribbon that twists as it follows the pointer. */
export function StreamerTrail({ colors = ["#6366f1", "#ec4899"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const spine: { x: number; y: number }[] = []
    return (frame) => {
      const { ctx, delta, time } = frame
      const at = wander(frame, idle)
      if (!at) {
        spine.length = 0
        return
      }
      while (spine.length < 38) spine.push({ ...at })
      const pace = Math.min(1, delta * 22)
      spine[0].x += (at.x - spine[0].x) * pace
      spine[0].y += (at.y - spine[0].y) * pace
      for (let i = 1; i < spine.length; i++) {
        const [a, b] = [spine[i - 1], spine[i]]
        b.x += (a.x - b.x) * Math.min(1, delta * 26)
        b.y += (a.y - b.y) * Math.min(1, delta * 26) + delta * 6
      }
      const edge = spine.map((p, i) => {
        const [a, b] = [spine[Math.max(0, i - 1)], spine[Math.min(spine.length - 1, i + 1)]]
        const long = Math.hypot(b.x - a.x, b.y - a.y) || 1
        const width = Math.sin(i * 0.34 - time * 3) * 11 * Math.sin((i / (spine.length - 1)) * Math.PI) ** 0.5
        return { x: p.x, y: p.y, nx: (-(b.y - a.y) / long) * width, ny: ((b.x - a.x) / long) * width, width }
      })
      for (let i = 1; i < edge.length; i++) {
        const [a, b] = [edge[i - 1], edge[i]]
        ctx.fillStyle = ctx.strokeStyle = b.width > 0 ? colors[0] : colors[1 % colors.length]
        ctx.globalAlpha = 1 - (i / edge.length) * 0.6
        ctx.lineWidth = 0.8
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
