import { CanvasStage, between, rand, softDot, wander, type Draw } from "@/components/swank/canvas-stage"

/** An electric arc that crackles behind the pointer. */
export function SparkTrail({ colors = ["#818cf8", "#e0e7ff"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const glow = softDot(colors[0])
    const path: { x: number; y: number; age: number }[] = []
    let last: { x: number; y: number } | null = null
    return (frame) => {
      const { ctx, time, delta, dark } = frame
      const at = wander(frame, idle)
      if (at) {
        last ??= at
        if (between(last, at, 9, (x, y) => path.unshift({ x, y, age: 0 }))) last = at
      } else last = null
      for (const point of path) point.age += delta
      while (path.length > 70 || (path.length && path[path.length - 1].age > 0.55)) path.pop()
      if (dark) ctx.globalCompositeOperation = "lighter"
      ctx.lineCap = ctx.lineJoin = "round"
      const beat = Math.floor(time * 22)
      const head = path[0]
      if (head) {
        ctx.globalAlpha = (0.55 + rand(beat) * 0.35) * (1 - head.age / 0.55) * (dark ? 1 : 0.7)
        ctx.drawImage(glow, head.x - 38, head.y - 38, 76, 76)
      }
      if (path.length < 3) return
      const jolt = (i: number, arc: number, loose: number) => ({
        x: path[i].x + (rand(beat * 97 + i * 3 + arc * 31) - 0.5) * loose * Math.min(1, i / 3),
        y: path[i].y + (rand(beat * 53 + i * 5 + arc * 17) - 0.5) * loose * Math.min(1, i / 3),
      })
      const bolt = (arc: number, loose: number, widths: [number, number, string][]) => {
        for (let i = 1; i < path.length; i++) {
          const [a, b] = [jolt(i - 1, arc, loose), jolt(i, arc, loose)]
          const left = 1 - path[i].age / 0.55
          for (const [width, alpha, color] of widths) {
            ctx.strokeStyle = color
            ctx.globalAlpha = Math.max(0, left) * alpha
            ctx.lineWidth = Math.max(0.3, width * left)
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      bolt(1, 24, [[0.9, 0.55, colors[0]]])
      bolt(2, 32, [[0.7, 0.35, colors[0]]])
      bolt(0, 11, [[9, 0.12, colors[0]], [4.5, 0.25, colors[0]], [2, 1, dark ? (colors[1] ?? "white") : colors[0]]])
      // Now and then a short branch jumps off to the side.
      for (let fork = 0; fork < 3; fork++) {
        const i = Math.floor(rand(beat * 7 + fork) * (path.length - 1))
        let { x, y } = jolt(i, 0, 11)
        const angle = rand(beat * 11 + fork) * 7
        ctx.strokeStyle = colors[0]
        ctx.lineWidth = 0.9
        ctx.globalAlpha = 0.6 * (1 - path[i].age / 0.55)
        ctx.beginPath()
        ctx.moveTo(x, y)
        for (let k = 0; k < 4; k++) ctx.lineTo((x += Math.cos(angle) * 7 + (rand(beat + k * 3 + fork) - 0.5) * 9), (y += Math.sin(angle) * 7 + (rand(beat + k * 5 + fork) - 0.5) * 9))
        ctx.stroke()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${idle}`} create={create} className={className} />
}
