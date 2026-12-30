import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Head and tail lights left on film as cars follow the bends. */
export function NightRoad({ colors = ["#f8fafc", "#fbbf24", "#ef4444"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    return ({ ctx, width, height, time, dark }) => {
      const at = (lane: number, depth: number) => {
        const near = depth ** 2.2
        const bend = Math.sin(depth * 3.2 + 0.6) * width * 0.16 * (1 - depth * 0.6)
        return [width * 0.52 + bend + lane * (4 + near * width * 0.5), height * (0.18 + near * 0.95)]
      }
      ctx.lineCap = "round"
      for (let i = 0; i < 44; i++) {
        const away = i % 2 === 0
        const lane = (away ? 0.12 : -0.12) + (away ? 1 : -1) * rand(i) * 0.85
        const life = (rand(i + 70) + time * speed * (0.05 + rand(i + 20) * 0.07)) % 1
        const head = away ? 1.15 - life * 1.3 : life * 1.3 - 0.15
        ctx.strokeStyle = away ? colors[2] : dark ? colors[rand(i + 40) > 0.6 ? 1 : 0] : colors[1]
        for (let j = 0; j < 14; j++) {
          const a = head + (away ? 1 : -1) * j * 0.024
          const b = head + (away ? 1 : -1) * (j + 1) * 0.024
          if (Math.min(a, b) < 0 || Math.max(a, b) > 1.1) continue
          ctx.globalAlpha = (1 - j / 14) * (0.35 + Math.max(a, 0) * 0.65)
          ctx.lineWidth = 0.6 + a ** 2 * 4
          ctx.beginPath()
          ctx.moveTo(...(at(lane, a) as [number, number]))
          ctx.lineTo(...(at(lane, b) as [number, number]))
          ctx.stroke()
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
