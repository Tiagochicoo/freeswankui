import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Slow dots with thin lines drawn between any two that pass near each other. */
export function StarWeb({ colors = ["#6366f1", "#a855f7", "#38bdf8"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time, pointer }) => {
      const count = Math.min(120, Math.round((width * height) / 1900))
      const t = time * speed
      const points = Array.from({ length: count }, (_, i) => ({
        x: width * (0.5 + 0.56 * Math.sin(rand(i) * 20 + t * (0.03 + rand(i + 100) * 0.05))),
        y: height * (0.5 + 0.56 * Math.sin(rand(i + 200) * 20 + t * (0.03 + rand(i + 300) * 0.05))),
      }))
      if (pointer.over) points.push({ x: pointer.x, y: pointer.y })
      ctx.lineWidth = 0.8
      points.forEach((a, i) => {
        ctx.fillStyle = ctx.strokeStyle = colors[i % 3]
        for (let j = i + 1; j < points.length; j++) {
          const reach = j === count ? 130 : 88
          const far = Math.hypot(a.x - points[j].x, a.y - points[j].y)
          if (far > reach) continue
          ctx.globalAlpha = (1 - far / reach) * 0.7
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(points[j].x, points[j].y)
          ctx.stroke()
        }
        ctx.globalAlpha = 0.9
        ctx.beginPath()
        ctx.arc(a.x, a.y, 1.4 + rand(i + 400), 0, 7)
        ctx.fill()
      })
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
