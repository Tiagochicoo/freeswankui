import { CanvasStage, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Mountain after mountain drawn with single strokes. */
export function RidgeLines({ colors = ["#a1a1aa", "#818cf8", "#e879f9"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time, pointer }) => {
      const lines = 26
      ctx.lineJoin = "round"
      for (let row = 0; row < lines; row++) {
        const depth = row / lines
        const base = height * (0.32 + depth * 0.66)
        const seed = row * 1.7
        const path = new Path2D()
        for (let x = 0; x <= width + 6; x += 6) {
          const u = x / width
          const middle = Math.exp(-(((u - 0.5) * 3.2) ** 2))
          const t = time * speed * 0.5
          const shape = Math.abs(Math.sin(u * 9 + seed + t * 0.6) * Math.sin(u * 17 - seed * 2.3 + t) + 0.5 * Math.sin(u * 31 + seed * 5 - t))
          const near = pointer.over ? Math.exp(-((pointer.x - x) ** 2 + (pointer.y - base) ** 2) / 9000) * 26 : 0
          path.lineTo(x, base - shape * middle * height * 0.2 - near)
        }
        const under = new Path2D(path)
        under.lineTo(width + 6, height * 1.1)
        under.lineTo(0, height * 1.1)
        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = "destination-out"
        ctx.fill(under)
        ctx.globalCompositeOperation = "source-over"
        ctx.globalAlpha = 0.3 + depth * 0.7
        ctx.strokeStyle = colors[row % 9 === 4 ? 2 : row % 4 === 1 ? 1 : 0]
        ctx.lineWidth = 1.1
        ctx.stroke(path)
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
