import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** A turning globe of points, joined where they come close. */
export function DotPlanet({ colors = ["#818cf8", "#38bdf8", "#c084fc"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const points = Array.from({ length: 190 }, (_, i) => {
      const y = 1 - (i / 189) * 2
      const ring = Math.sqrt(1 - y * y)
      const angle = i * 2.39996 + rand(i) * 0.5
      return [Math.cos(angle) * ring, y, Math.sin(angle) * ring]
    })
    const pairs = points.flatMap((a, i) => points.slice(i + 1).flatMap((b, j) => (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 0.27 ? [[i, i + 1 + j]] : [])))
    let tilt = 0
    return ({ ctx, width, height, time, delta, pointer }) => {
      const radius = Math.min(width, height) * 0.42
      tilt += ((pointer.over ? (pointer.y / height - 0.5) * 1.2 : 0.3) - tilt) * Math.min(1, delta * 3 || 1)
      const [c, s, ct, st] = [Math.cos(time * speed * 0.2), Math.sin(time * speed * 0.2), Math.cos(tilt), Math.sin(tilt)]
      const spun = points.map(([x, y, z]) => {
        const [x1, z1] = [x * c - z * s, x * s + z * c]
        const [y2, z2] = [y * ct - z1 * st, y * st + z1 * ct]
        return [width / 2 + x1 * radius, height / 2 + y2 * radius, (z2 + 1) / 2]
      })
      ctx.lineWidth = 0.7
      pairs.forEach(([i, j]) => {
        const [a, b] = [spun[i], spun[j]]
        ctx.globalAlpha = 0.06 + ((a[2] + b[2]) / 2) ** 2 * 0.5
        ctx.strokeStyle = colors[i % 3]
        ctx.beginPath()
        ctx.moveTo(a[0], a[1])
        ctx.lineTo(b[0], b[1])
        ctx.stroke()
      })
      spun.forEach(([x, y, z], i) => {
        ctx.globalAlpha = 0.15 + z * z * 0.85
        ctx.fillStyle = colors[i % 3]
        ctx.beginPath()
        ctx.arc(x, y, 0.6 + z * 1.6, 0, 7)
        ctx.fill()
      })
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
