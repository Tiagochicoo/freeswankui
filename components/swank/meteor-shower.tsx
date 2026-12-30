import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Bright heads with long tails, all falling the same way. */
export function MeteorShower({ colors = ["#818cf8", "#c4b5fd", "#38bdf8"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time, color }) => {
      const [dx, dy] = [0.94, 0.34]
      ctx.lineCap = "round"
      for (let i = 0; i < 34; i++) {
        const depth = 0.3 + rand(i) * 0.7
        const span = width * 1.5 + 200
        const run = (rand(i + 60) * span + time * speed * (60 + depth * 190)) % span
        const x = run * dx - width * 0.25
        const y = rand(i + 90) * height * 1.3 - height * 0.35 + run * dy * 0.6
        const tail = 40 + depth * 110
        const fill = ctx.createLinearGradient(x, y, x - tail * dx, y - tail * dy)
        fill.addColorStop(0, colors[i % 3])
        fill.addColorStop(1, "transparent")
        ctx.strokeStyle = fill
        ctx.globalAlpha = depth
        ctx.lineWidth = 0.6 + depth * 1.6
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x - tail * dx, y - tail * dy)
        ctx.stroke()
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(x, y, 0.6 + depth * 1.1, 0, 7)
        ctx.fill()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
