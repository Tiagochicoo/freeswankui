import { CanvasStage, between, rand, wander, type Draw } from "@/components/swank/canvas-stage"

/** Leaves scraps of colored paper along the path of the mouse, and throws a handful on click. */
export function ConfettiTrail({ colors = ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#a855f7"], idle = false, className }: { colors?: string[]; idle?: boolean; className?: string }) {
  const create = (): Draw => {
    const paper: { x: number; y: number; vx: number; vy: number; turn: number; spin: number; flip: number; life: number; kind: number; size: number }[] = []
    // Paper seen from behind is in its own shade.
    const backs = colors.map((color) => `color-mix(in oklab, ${color} 82%, black)`)
    let [n, held, last] = [0, false, null as { x: number; y: number } | null]
    const drop = (x: number, y: number, force: number) => {
      const angle = rand(++n) * 7
      paper.push({ x, y, vx: Math.cos(angle) * force * rand(n + 0.2), vy: Math.sin(angle) * force * rand(n + 0.4) - force * 0.5, turn: angle, spin: (rand(n + 0.6) - 0.5) * 9, flip: rand(n + 0.8) * 7, life: 1, kind: n, size: 0.75 + rand(n + 0.1) * 0.5 })
    }
    return (frame) => {
      const { ctx, delta, pointer, height } = frame
      const at = wander(frame, idle)
      if (at) {
        last ??= at
        if (between(last, at, 13, (x, y) => drop(x, y, 90))) last = at
      } else last = null
      if (pointer.down && !held && !pointer.touch) for (let i = 0; i < 70; i++) drop(pointer.x, pointer.y, 420)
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
        const face = Math.cos(p.flip)
        ctx.scale(p.size, p.size * face)
        ctx.globalAlpha = Math.min(1, p.life * 3)
        ctx.fillStyle = (face > 0 ? colors : backs)[p.kind % colors.length]
        ctx.beginPath()
        if (p.kind % 7 === 0) ctx.arc(0, 0, 3.4, 0, 7)
        else if (p.kind % 5 === 0) ctx.roundRect(-7, -1.2, 14, 2.4, 1)
        else ctx.roundRect(-4.5, -3, 9, 6, 1)
        ctx.fill()
        ctx.restore()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${idle}`} create={create} className={className} />
}
