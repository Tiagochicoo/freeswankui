import { CanvasStage, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Mountain after mountain drawn with single strokes. */
export function RidgeLines({ colors = ["#a1a1aa", "#818cf8", "#e879f9"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time, pointer }) => {
      const lines = 30
      const step = 4
      ctx.lineJoin = "round"
      for (let row = 0; row < lines; row++) {
        const depth = row / (lines - 1)
        const base = height * (0.34 + depth * 0.62)
        const seed = row * 1.7
        const path = new Path2D()
        for (let x = 0; x <= width + step; x += step) {
          const u = x / width
          const middle = Math.exp(-(((u - 0.5) * 3.1) ** 2))
          const t = time * speed * 0.3
          const wave = Math.sin(u * 9 + seed + t * 0.6) * Math.sin(u * 17 - seed * 2.3 + t) + 0.45 * Math.sin(u * 31 + seed * 5 - t) + 0.16 * Math.sin(u * 67 + seed * 3 + t * 2)
          // Squared, so the valleys stay round instead of folding into spikes.
          const shape = 0.92 * wave * wave
          const near = pointer.over ? Math.exp(-((pointer.x - x) ** 2 + (pointer.y - base) ** 2) / 9000) * 26 : 0
          path.lineTo(x, base - shape * middle * height * 0.2 - near)
        }
        const under = new Path2D(path)
        under.lineTo(width + step, height * 1.1)
        under.lineTo(0, height * 1.1)
        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = "destination-out"
        ctx.fill(under)
        ctx.globalCompositeOperation = "source-over"
        // Each line glows in the middle and gives way to grey at both ends.
        const ink = ctx.createLinearGradient(0, 0, width, 0)
        const drift = 0.12 * Math.sin(time * speed * 0.25 + depth * 3)
        ink.addColorStop(0, `color-mix(in srgb, ${colors[0]} 15%, transparent)`)
        ink.addColorStop(0.22, colors[0])
        ink.addColorStop(0.42 + drift, colors[1])
        ink.addColorStop(0.6 + drift, colors[2])
        ink.addColorStop(0.8, colors[0])
        ink.addColorStop(1, `color-mix(in srgb, ${colors[0]} 15%, transparent)`)
        ctx.globalAlpha = 0.18 + depth * 0.82
        ctx.strokeStyle = ink
        ctx.lineWidth = 0.9 + depth * 0.4
        ctx.stroke(path)
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
