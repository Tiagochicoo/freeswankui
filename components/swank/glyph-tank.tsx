import { CanvasStage, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Water made of type. Sweep the pointer through it to make waves. */
export function GlyphTank({ colors = ["#0ea5e9", "#38bdf8", "#6366f1"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const cells = 120
    const level = Array.from({ length: cells }, () => 0)
    const force = level.map(() => 0)
    const crests = "_.-~=^"
    let lastX = 0
    return ({ ctx, width, height, time, delta, pointer }) => {
      const steps = delta ? 3 : 0
      const push = pointer.over && delta ? Math.max(-1, Math.min(1, (pointer.x - lastX) / 40)) : 0
      lastX = pointer.x
      for (let step = 0; step < steps; step++) {
        for (let i = 0; i < cells; i++) {
          const around = (level[Math.max(0, i - 1)] + level[Math.min(cells - 1, i + 1)]) / 2 - level[i]
          force[i] = (force[i] + around * 0.5 - level[i] * 0.004) * 0.988
          if (push) force[i] += Math.abs(push) * 0.012 * Math.exp(-(((i / cells) * width - pointer.x) ** 2) / 1800)
        }
        for (let i = 0; i < cells; i++) level[i] += force[i]
      }
      const [w, h] = [8, 12]
      const t = time * speed
      ctx.font = "500 12px ui-monospace, monospace"
      for (let x = 0; x < width; x += w) {
        const swell = Math.sin(x / 95 + t * 0.7) * 0.045 + Math.sin(x / 41 - t * 1.1) * 0.022
        const top = height * (0.42 - swell - level[Math.min(cells - 1, Math.floor((x / width) * cells))] * 0.5)
        const first = Math.ceil(top / h) * h
        // Higher and lower marks inside one row make the surface look smoother than the grid is.
        ctx.fillStyle = colors[1]
        ctx.globalAlpha = 1
        ctx.fillText(crests[Math.max(0, Math.min(5, Math.floor(((first - top) / h) * 6)))], x, first)
        for (let y = first + h; y < height + h; y += h) {
          const depth = Math.min(1, (y - top) / (height - top))
          const glint = Math.sin(x / 26 + y / 17 + t * 1.1) + Math.sin(x / 43 - y / 9 + t * 0.6)
          ctx.fillStyle = colors[depth < 0.45 ? 0 : 2]
          ctx.globalAlpha = Math.max(0.16, (1 - depth * 0.75) * (0.55 + glint * 0.25))
          ctx.fillText(glint > 1.1 ? "≈" : glint > 0.5 ? "~" : glint > -0.3 ? "-" : "·", x, y)
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
