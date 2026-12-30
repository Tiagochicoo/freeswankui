import { CanvasStage, rand, softDot, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Stars that stream past as if you were flying through them. */
export function StarRush({ colors = ["#a5b4fc", "#e879f9", "#93c5fd"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const glows = colors.map(softDot)
    const aim = { x: 0, y: 0 }
    return ({ ctx, width, height, time, delta, color, dark, pointer }) => {
      const reach = Math.hypot(width, height) / 2
      const ease = Math.min(1, delta * 2)
      aim.x += ((pointer.over ? (pointer.x / width - 0.5) * 0.24 : 0) - aim.x) * ease
      aim.y += ((pointer.over ? (pointer.y / height - 0.5) * 0.24 : 0) - aim.y) * ease
      const [cx, cy] = [width * (0.5 + aim.x), height * (0.5 + aim.y)]
      if (dark) ctx.globalCompositeOperation = "lighter"
      ctx.globalAlpha = dark ? 0.2 : 0.1
      ctx.drawImage(glows[0], cx - reach * 0.75, cy - reach * 0.6, reach * 1.5, reach * 1.2)
      ctx.lineCap = "round"
      for (let i = 0; i < 320; i++) {
        const life = (rand(i) + time * speed * (0.05 + rand(i + 900) * 0.07)) % 1
        const angle = rand(i + 300) * Math.PI * 2
        const far = 0.03 + rand(i + 600) * 0.28
        const from = (far / (1.02 - life)) * reach
        const to = (far / (1.02 - Math.max(life - 0.012 - life * 0.05, 0))) * reach
        if (to > reach * 1.35) continue
        const [x, y] = [Math.cos(angle), Math.sin(angle)]
        const [hx, hy, tx, ty] = [cx + x * from, cy + y * from, cx + x * to, cy + y * to]
        const tint = i % 3 ? color : colors[(i / 3) % 3]
        const trail = ctx.createLinearGradient(hx, hy, tx, ty)
        trail.addColorStop(0, tint)
        trail.addColorStop(1, `color-mix(in srgb, ${tint} 1%, transparent)`)
        ctx.globalAlpha = Math.min(1, life * 1.5) * (dark ? 1 : 0.75)
        ctx.strokeStyle = trail
        ctx.lineWidth = 0.5 + life ** 2 * 2
        ctx.beginPath()
        ctx.moveTo(hx, hy)
        ctx.lineTo(tx, ty)
        ctx.stroke()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
