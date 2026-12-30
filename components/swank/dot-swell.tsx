import { CanvasStage, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** A sheet of dots that rolls like the sea. */
export function DotSwell({ colors = ["#6366f1", "#22d3ee", "#a78bfa"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time, pointer }) => {
      const t = time * speed
      for (let row = 0; row < 26; row++) {
        const depth = row / 25
        const near = 0.25 + depth * depth * 1.3
        const base = height * (0.34 + depth * depth * 0.7)
        ctx.fillStyle = colors[row % 3]
        for (let col = -26; col <= 26; col++) {
          const x = width / 2 + col * near * Math.max(width / 40, 13)
          if (x < -5 || x > width + 5) continue
          const wave = Math.sin(col * 0.32 + t) + Math.sin(row * 0.45 - t * 0.8 + col * 0.1)
          const lift = pointer.over ? 26 * Math.exp(-((pointer.x - x) ** 2 + (pointer.y - base) ** 2) / 5000) : 0
          ctx.globalAlpha = (0.2 + depth * 0.6) * (0.55 + 0.225 * wave)
          ctx.beginPath()
          ctx.arc(x, base - wave * 11 * near - lift, 0.7 + near * (1 + wave * 0.35), 0, 7)
          ctx.fill()
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
