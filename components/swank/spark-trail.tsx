import { CanvasStage, rand, wander, type Draw } from "@/components/swank/canvas-stage"

/** An electric arc that crackles behind the pointer. */
export function SparkTrail({ colors = ["#818cf8", "#e0e7ff"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const path: { x: number; y: number }[] = []
    return (frame) => {
      const { ctx, time, dark } = frame
      const at = wander(frame, idle)
      if (at) path.unshift({ ...at })
      if (path.length > (at ? 24 : 0)) path.length = Math.max(0, path.length - 2)
      if (path.length < 3) return
      ctx.lineCap = ctx.lineJoin = "round"
      const beat = Math.floor(time * 24)
      for (let arc = 0; arc < 3; arc++) {
        const line = new Path2D()
        path.forEach((p, i) => {
          const loose = Math.min(1, i / 4) * (arc ? 13 : 6)
          line.lineTo(p.x + (rand(beat * 97 + i * 3 + arc * 31) - 0.5) * loose, p.y + (rand(beat * 53 + i * 5 + arc * 17) - 0.5) * loose)
        })
        ctx.strokeStyle = colors[0]
        ctx.globalAlpha = arc ? 0.35 : 0.22
        ctx.lineWidth = arc ? 1 : 8
        ctx.stroke(line)
        if (!arc) {
          ctx.globalAlpha = 1
          ctx.lineWidth = 1.8
          ctx.strokeStyle = dark ? (colors[1] ?? colors[0]) : colors[0]
          ctx.stroke(line)
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${idle}`} create={create} className={className} />
}
