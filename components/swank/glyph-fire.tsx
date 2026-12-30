import { CanvasStage, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** A bed of flames made of characters. */
export function GlyphFire({ colors = ["#b91c1c", "#f97316", "#facc15"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const shades = " .,:;+*xX#@"
    const wave = (x: number, y: number, t: number) => Math.sin(x * 0.31 + t * 1.3) + Math.sin(x * 0.17 - t * 0.9 + y * 0.2) + Math.sin(x * 0.67 + y * 0.31 + t * 2.1) * 0.6
    return ({ ctx, width, height, time, pointer }) => {
      const [w, h] = [9, 13]
      const rows = Math.ceil(height / h)
      const t = time * speed
      ctx.font = "bold 12px ui-monospace, monospace"
      for (let col = 0; col < width / w; col++) {
        const gust = pointer.over ? 5 * Math.exp(-(((pointer.x - col * w) / 60) ** 2)) : 0
        const reach = rows * 0.5 + wave(col, 0, t) * rows * 0.1 + gust
        for (let up = 0; up < reach + 3; up++) {
          const heat = 1 - up / reach + wave(col + up * 0.4, up * 1.4 + t * 5, t) * 0.13
          if (heat < 0.06) continue
          const index = Math.min(10, Math.floor(heat * 11))
          ctx.fillStyle = colors[heat > 0.68 ? 2 : heat > 0.36 ? 1 : 0]
          ctx.globalAlpha = Math.min(1, 0.3 + heat)
          ctx.fillText(shades[index], col * w, height - up * h)
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
