import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Stars that stream past as if you were flying through them. */
export function StarRush({ colors = ["#a5b4fc", "#e879f9", "#93c5fd"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time, color }) => {
      const reach = Math.hypot(width, height) / 2
      ctx.lineCap = "round"
      for (let i = 0; i < 260; i++) {
        const life = (rand(i) + time * speed * (0.08 + rand(i + 900) * 0.12)) % 1
        const angle = rand(i + 300) * Math.PI * 2
        const far = 0.04 + rand(i + 600) * 0.3
        const from = (far / (1.02 - life)) * reach
        const to = (far / (1.02 - Math.max(life - 0.035, 0))) * reach
        if (to > reach * 1.2) continue
        const [x, y] = [Math.cos(angle), Math.sin(angle)]
        ctx.globalAlpha = Math.min(1, life * 1.6)
        ctx.strokeStyle = i % 3 ? color : colors[i % 9 === 0 ? 0 : i % 9 === 3 ? 1 : 2]
        ctx.lineWidth = 0.4 + life * 1.8
        ctx.beginPath()
        ctx.moveTo(width / 2 + x * from, height / 2 + y * from)
        ctx.lineTo(width / 2 + x * to, height / 2 + y * to)
        ctx.stroke()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
