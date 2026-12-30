import { CanvasStage, rand, wander, type Draw } from "@/components/swank/canvas-stage"

/** Leaves scraps of colored paper along the path of the mouse, and throws a handful on click. */
export function ConfettiTrail({ colors = ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#a855f7"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const paper: { x: number; y: number; vx: number; vy: number; turn: number; spin: number; flip: number; life: number; color: string }[] = []
    let [n, held, since] = [0, false, 0]
    const drop = (x: number, y: number, force: number) => {
      const angle = rand(++n) * 7
      paper.push({ x, y, vx: Math.cos(angle) * force * rand(n + 0.2), vy: Math.sin(angle) * force * rand(n + 0.4) - force * 0.5, turn: angle, spin: (rand(n + 0.6) - 0.5) * 9, flip: rand(n + 0.8) * 7, life: 1, color: colors[n % colors.length] })
    }
    return (frame) => {
      const { ctx, delta, pointer, height } = frame
      const at = wander(frame, idle)
      since += delta
      if (at && since > 0.035) {
        since = 0
        drop(at.x, at.y, 90)
      }
      if (pointer.down && !held) for (let i = 0; i < 70; i++) drop(pointer.x, pointer.y, 420)
      held = pointer.down
      if (paper.length > 400) paper.splice(0, paper.length - 400)
      for (let i = paper.length - 1; i >= 0; i--) {
        const p = paper[i]
        p.life -= delta * 0.4
        if (p.life <= 0 || p.y > height + 20) {
          paper.splice(i, 1)
          continue
        }
        const drag = Math.exp(-delta * 2)
        p.vx = p.vx * drag + Math.sin(p.flip) * 40 * delta
        p.vy = p.vy * drag + 230 * delta
        p.x += p.vx * delta
        p.y += p.vy * delta
        p.turn += p.spin * delta
        p.flip += delta * 7
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.turn)
        ctx.scale(1, Math.cos(p.flip))
        ctx.globalAlpha = Math.min(1, p.life * 3)
        ctx.fillStyle = p.color
        ctx.fillRect(-4, -2.5, 8, 5)
        ctx.restore()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${idle}`} create={create} className={className} />
}
