import { CanvasStage, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Moving bands drawn with nothing but type. */
export function GlyphWaves({ colors = ["#71717a", "#a1a1aa", "#6366f1"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const shades = " .:-=+*#%@"
    return ({ ctx, width, height, time, pointer }) => {
      const [w, h] = [9, 14]
      const t = time * speed
      ctx.font = "12px ui-monospace, monospace"
      for (let y = 0; y < height; y += h) {
        for (let x = 0; x < width; x += w) {
          const [u, v] = [x / 90, y / 90]
          let shade = 0.5 + 0.25 * (Math.sin(u + t * 0.6 + Math.sin(v * 1.3 + t * 0.3) * 1.5) + Math.sin(v * 1.7 - t * 0.4 + u * 0.5))
          if (pointer.over) shade += 0.6 * Math.exp(-((pointer.x - x) ** 2 + (pointer.y - y) ** 2) / 4000)
          const index = Math.min(9, Math.floor(shade * 10))
          if (index < 1) continue
          ctx.fillStyle = colors[index > 7 ? 2 : index > 4 ? 1 : 0]
          ctx.globalAlpha = 0.25 + index / 13
          ctx.fillText(shades[index], x, y + h)
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
