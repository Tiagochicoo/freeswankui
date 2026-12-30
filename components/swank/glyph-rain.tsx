import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Columns of characters that fall at different depths. */
export function GlyphRain({ colors = ["#16a34a", "#22c55e", "#86efac"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const glyphs = "01<>[]{}/\\|=+*#:;%&?ABCDEFXYZ"
    return ({ ctx, width, height, time, color }) => {
      const size = 14
      ctx.textAlign = "center"
      for (let col = 0; col < width / size; col++) {
        const depth = 0.4 + rand(col) * 0.6
        const rows = height / size
        const tail = 6 + rand(col + 40) * 14
        const head = (rand(col + 80) * 60 + time * speed * (3 + depth * 7)) % (rows + tail)
        ctx.font = `${size * (0.7 + depth * 0.3)}px ui-monospace, monospace`
        for (let i = 0; i < tail; i++) {
          const row = Math.floor(head) - i
          if (row < 0 || row > rows) continue
          const pick = rand(row * 31 + col * 7 + Math.floor(time * speed * 2 * rand(row + col)))
          ctx.fillStyle = i ? colors[i < 3 ? 2 : i < 8 ? 1 : 0] : color
          ctx.globalAlpha = depth * (1 - i / tail)
          ctx.fillText(glyphs[Math.floor(pick * glyphs.length)], (col + 0.5) * size, (row + 1) * size)
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
