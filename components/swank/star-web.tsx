import { CanvasStage, rand, softDot, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Slow dots with thin lines drawn between any two that pass near each other. */
export function StarWeb({ colors = ["#6366f1", "#a855f7", "#38bdf8"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    // Walks back and forth between two edges at a steady pace, so dots spread evenly.
    const between = (n: number) => Math.abs((((n % 2) + 2) % 2) - 1)
    const glows = colors.map(softDot)
    return ({ ctx, width, height, time, pointer, dark }) => {
      const count = Math.min(150, Math.round((width * height) / 2600))
      const t = time * speed
      const points = Array.from({ length: count }, (_, i) => ({
        x: width * (between(rand(i) * 2 + (rand(i + 100) - 0.5) * t * 0.05) * 1.1 - 0.05),
        y: height * (between(rand(i + 200) * 2 + (rand(i + 300) - 0.5) * t * 0.07) * 1.14 - 0.07),
        near: rand(i + 400),
      }))
      if (pointer.over) points.push({ x: pointer.x, y: pointer.y, near: 1 })
      points.forEach((a, i) => {
        ctx.fillStyle = ctx.strokeStyle = colors[i % 3]
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j]
          const reach = j === count ? 150 : 96
          const far = Math.hypot(a.x - b.x, a.y - b.y)
          if (far > reach) continue
          ctx.globalAlpha = (1 - far / reach) ** 1.4 * (0.35 + ((a.near + b.near) / 2) * 0.55)
          ctx.lineWidth = 0.6 + ((a.near + b.near) / 2) * 0.5
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
        const size = 1 + a.near ** 3 * 1.8
        ctx.globalAlpha = (0.15 + a.near * 0.35) * (dark ? 1 : 0.6)
        ctx.drawImage(glows[i % 3], a.x - size * 5, a.y - size * 5, size * 10, size * 10)
        ctx.globalAlpha = 0.45 + a.near * 0.55
        ctx.beginPath()
        ctx.arc(a.x, a.y, size, 0, 7)
        ctx.fill()
      })
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
