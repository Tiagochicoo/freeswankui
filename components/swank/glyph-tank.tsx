import { CanvasStage, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Water made of type. Sweep the pointer through it to make waves. */
export function GlyphTank({ colors = ["#0ea5e9", "#38bdf8", "#6366f1"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const cells = 90
    const level = Array.from({ length: cells }, () => 0)
    const force = level.map(() => 0)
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
      const [w, h] = [9, 13]
      ctx.font = "12px ui-monospace, monospace"
      for (let x = 0; x < width; x += w) {
        const swell = Math.sin(x / 70 + time * speed) * 0.035 + Math.sin(x / 31 - time * speed * 1.4) * 0.02
        const top = height * (0.45 - swell - level[Math.min(cells - 1, Math.floor((x / width) * cells))] * 0.5)
        for (let y = Math.max(h, Math.ceil(top / h) * h); y < height + h; y += h) {
          const depth = (y - top) / height
          const crest = y - top < h
          ctx.fillStyle = colors[crest ? 1 : depth < 0.25 ? 0 : 2]
          ctx.globalAlpha = crest ? 1 : Math.max(0.16, 0.75 - depth * 1.1)
          const glint = Math.sin(x / 22 + y / 9 + time * speed * 1.6)
          ctx.fillText(crest ? "~" : glint > 0.6 ? "=" : glint > 0 ? "-" : ".", x, y)
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
