import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** A night sky photographed for hours, turning around one point. */
export function StarTrails({ colors = ["#818cf8", "#c4b5fd", "#fcd34d"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time }) => {
      const [cx, cy] = [width * 0.5, height * 0.58]
      const reach = Math.hypot(width, height) * 0.62
      ctx.lineCap = "round"
      for (let i = 0; i < 130; i++) {
        const radius = Math.sqrt((i + rand(i)) / 130) * reach
        const at = rand(i + 200) * Math.PI * 2 + time * speed * 0.06
        const length = 0.25 + rand(i + 400) * 0.9
        ctx.strokeStyle = colors[i % 11 === 0 ? 2 : i % 2]
        ctx.globalAlpha = 0.25 + rand(i + 700) * 0.65
        ctx.lineWidth = 0.6 + rand(i + 800) * 1.2
        ctx.beginPath()
        ctx.arc(cx, cy, radius, at, at + length)
        ctx.stroke()
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
