import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** A night sky photographed for hours, turning around one point. */
export function StarTrails({ colors = ["#818cf8", "#c4b5fd", "#fcd34d"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time, dark }) => {
      const [cx, cy] = [width * 0.5, height * 0.92]
      const reach = Math.hypot(width * 0.5, height) * 1.02
      const count = 240
      ctx.lineCap = "round"
      for (let i = 0; i < count; i++) {
        const radius = Math.sqrt((i + rand(i)) / count) * reach
        const head = rand(i + 200) * Math.PI * 2 + time * speed * 0.035
        const length = 0.35 + rand(i + 400) * 0.75
        const bright = rand(i + 700) ** 2
        ctx.strokeStyle = colors[i % 9 === 0 ? 2 : i % 2]
        ctx.lineWidth = 0.6 + bright * 1.3
        // Four pieces that overlap, so a trail thins out toward its older end.
        for (let part = 1; part <= 4; part++) {
          ctx.globalAlpha = (0.08 + bright * 0.26) * (dark ? 1 : 0.9)
          ctx.beginPath()
          ctx.arc(cx, cy, radius, head - (length * part) / 4, head)
          ctx.stroke()
        }
        if (bright < 0.45) continue
        ctx.globalAlpha = bright
        ctx.fillStyle = dark ? "white" : colors[i % 2]
        ctx.beginPath()
        ctx.arc(cx + Math.cos(head) * radius, cy + Math.sin(head) * radius, 0.5 + bright * 0.8, 0, 7)
        ctx.fill()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
