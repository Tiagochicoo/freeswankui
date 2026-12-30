import { CanvasStage, rand, wander, type Draw } from "@/components/swank/canvas-stage"

/** Grid cells that light up under the pointer and fade out. */
export function PixelTrail({ colors = ["#6366f1", "#a855f7", "#ec4899"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const cells = new Map<string, { col: number; row: number; heat: number }>()
    const size = 16
    return (frame) => {
      const { ctx, delta } = frame
      const at = wander(frame, idle)
      if (at) {
        for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) {
          const [col, row] = [Math.floor(at.x / size) + x, Math.floor(at.y / size) + y]
          const heat = 1 - Math.hypot(x, y) / 2.9
          if (heat < rand(col * 91 + row * 7) * 0.8) continue
          const key = `${col},${row}`
          const cell = cells.get(key)
          if (cell) cell.heat = Math.max(cell.heat, heat)
          else cells.set(key, { col, row, heat })
        }
      }
      cells.forEach((cell, key) => {
        cell.heat -= delta * (0.5 + rand(cell.col * 13 + cell.row) * 0.7)
        if (cell.heat <= 0) return cells.delete(key)
        ctx.globalAlpha = Math.min(1, cell.heat * 1.3)
        ctx.fillStyle = colors[Math.floor(rand(cell.col * 7 + cell.row * 31) * colors.length)]
        ctx.fillRect(cell.col * size + 1, cell.row * size + 1, size - 2, size - 2)
      })
    }
  }
  return <CanvasStage key={`${colors.join()} ${idle}`} create={create} className={className} />
}
