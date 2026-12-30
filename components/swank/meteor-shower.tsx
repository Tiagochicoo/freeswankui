import { CanvasStage, rand, softDot, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Bright heads with long tails, all falling the same way. */
export function MeteorShower({ colors = ["#818cf8", "#c4b5fd", "#38bdf8"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const glows = colors.map(softDot)
    return ({ ctx, width, height, time, color, dark }) => {
      const [dx, dy] = [0.9, 0.436]
      for (let i = 0; i < 70; i++) {
        ctx.globalAlpha = (0.12 + rand(i + 500) * 0.4) * (0.6 + 0.4 * Math.sin(time * speed * (0.4 + rand(i)) + i))
        ctx.fillStyle = color
        const size = 0.8 + rand(i + 540) * 0.8
        ctx.fillRect(rand(i + 300) * width, rand(i + 400) * height, size, size)
      }
      ctx.lineCap = "round"
      const count = Math.max(10, Math.min(26, Math.round(width / 30)))
      for (let i = 0; i < count; i++) {
        const depth = 0.25 + rand(i) ** 1.6 * 0.75
        const span = width * 1.5 + 500
        const run = (rand(i + 60) * span + time * speed * (70 + depth * 200)) % span
        const x = run * dx - width * 0.3
        const y = rand(i + 90) * height * 1.7 - height * 0.95 + run * dy
        const tail = 60 + depth * 190
        const fill = ctx.createLinearGradient(x, y, x - tail * dx, y - tail * dy)
        const tint = colors[i % 3]
        fill.addColorStop(0, dark ? `color-mix(in srgb, ${tint} 35%, white)` : tint)
        fill.addColorStop(0.25, `color-mix(in srgb, ${tint} 60%, transparent)`)
        fill.addColorStop(1, `color-mix(in srgb, ${tint} 1%, transparent)`)
        ctx.globalAlpha = depth
        // A long thin wedge, wide at the head and nothing at the end.
        const half = 0.4 + depth * 1.1
        ctx.fillStyle = fill
        ctx.beginPath()
        ctx.moveTo(x - dy * half, y + dx * half)
        ctx.lineTo(x - tail * dx, y - tail * dy)
        ctx.lineTo(x + dy * half, y - dx * half)
        ctx.arc(x, y, half, Math.atan2(-dx, dy), Math.atan2(dx, -dy))
        ctx.fill()
        const glow = 5 + depth * 13
        ctx.globalAlpha = depth * (dark ? 0.7 : 0.4)
        ctx.drawImage(glows[i % 3], x - glow, y - glow, glow * 2, glow * 2)
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
