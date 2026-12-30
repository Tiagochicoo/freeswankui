import { CanvasStage, between, rand, wander, type Draw } from "@/components/swank/canvas-stage"

/** Grid cells that light up under the pointer and fade out. */
export function PixelTrail({ colors = ["#6366f1", "#a855f7", "#ec4899"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const cells = new Map<string, { col: number; row: number; heat: number }>()
    const size = 14
    let last: { x: number; y: number } | null = null
    const heatUp = (px: number, py: number) => {
      for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) {
        const [col, row] = [Math.floor(px / size) + x, Math.floor(py / size) + y]
        const heat = 1 - Math.hypot(x, y) / 2.9
        if (heat < rand(col * 91 + row * 7) * 0.85) continue
        const key = `${col},${row}`
        const cell = cells.get(key)
        if (cell) cell.heat = Math.max(cell.heat, heat)
        else cells.set(key, { col, row, heat })
      }
    }
    return (frame) => {
      const { ctx, delta } = frame
      const at = wander(frame, idle)
      if (at) {
        if (last) between(last, at, size / 2, heatUp)
        heatUp(at.x, at.y)
      }
      last = at
      cells.forEach((cell, key) => {
        cell.heat -= delta * (0.4 + rand(cell.col * 13 + cell.row) * 0.6)
        if (cell.heat <= 0) return cells.delete(key)
        const wide = (size - 2) * (0.55 + 0.45 * Math.min(1, cell.heat * 2.2))
        const inset = (size - wide) / 2
        ctx.globalAlpha = Math.min(1, cell.heat * 1.4) ** 1.2
        ctx.fillStyle = colors[Math.floor(rand(cell.col * 7 + cell.row * 31) * colors.length)]
        ctx.beginPath()
        ctx.roundRect(cell.col * size + inset, cell.row * size + inset, wide, wide, 2.5)
        ctx.fill()
      })
    }
  }
  return <CanvasStage key={`${colors.join()} ${idle}`} create={create} className={className} />
}
