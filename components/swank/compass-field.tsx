import { CanvasStage, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Rows of small needles that all turn to face the pointer. */
export function CompassField({ colors = ["#a1a1aa", "#6366f1", "#ec4899"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const angles: number[] = []
    return ({ ctx, width, height, time, delta, pointer, still }) => {
      const gap = 26
      const target = pointer.over ? pointer : { x: width * (0.5 + 0.4 * Math.cos(time * speed * 0.5)), y: height * (0.5 + 0.35 * Math.sin(time * speed * 0.8)) }
      ctx.lineCap = "round"
      ctx.lineWidth = 2
      let i = 0
      for (let y = gap / 2 + (height % gap) / 2; y < height; y += gap) {
        for (let x = gap / 2 + (width % gap) / 2; x < width; x += gap, i++) {
          const goal = Math.atan2(target.y - y, target.x - x)
          const from = angles[i] ?? goal
          const turn = Math.atan2(Math.sin(goal - from), Math.cos(goal - from))
          const angle = (angles[i] = still ? goal : from + turn * Math.min(1, delta * 7))
          const near = Math.exp(-Math.hypot(target.x - x, target.y - y) / 110)
          const reach = 4 + near * 6
          ctx.strokeStyle = colors[near > 0.5 ? 2 : near > 0.18 ? 1 : 0]
          ctx.globalAlpha = 0.25 + near * 0.75
          ctx.beginPath()
          ctx.moveTo(x - Math.cos(angle) * reach, y - Math.sin(angle) * reach)
          ctx.lineTo(x + Math.cos(angle) * reach, y + Math.sin(angle) * reach)
          ctx.stroke()
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
