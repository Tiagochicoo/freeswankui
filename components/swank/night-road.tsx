import { CanvasStage, rand, softDot, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Head and tail lights left on film as cars follow the bends. */
export function NightRoad({ colors = ["#fff7ed", "#fbbf24", "#f43f5e"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const glows = colors.map(softDot)
    return ({ ctx, width, height, time, dark }) => {
      // Depth runs from 0 at the horizon to 1 at the viewer. The road bends once on its way.
      const at = (lane: number, depth: number): [number, number] => {
        const near = depth ** 2.4
        const bend = Math.sin(depth * 3.6 + 0.25) * (1 - depth) ** 0.7 * width * 0.17
        return [width * 0.56 + bend - near * width * 0.1 + lane * (3 + near * width * 0.62), height * (0.26 + near * 0.9)]
      }
      if (dark) ctx.globalCompositeOperation = "lighter"
      const [hx, hy] = at(0, 0.05)
      ctx.globalAlpha = dark ? 0.2 : 0.16
      ctx.drawImage(glows[1], hx - width * 0.32, hy - height * 0.16, width * 0.64, height * 0.32)
      ctx.lineCap = "butt"
      const pieces = 26
      for (let i = 0; i < 46; i++) {
        const away = i % 2 === 0
        const row = Math.floor(rand(i) * 4)
        const lane = (away ? 1 : -1) * (0.14 + row * 0.2 + rand(i + 9) * 0.1)
        const life = (rand(i + 70) + time * speed * (0.055 + rand(i + 20) * 0.06)) % 1
        const long = 0.42 + rand(i + 33) * 0.5
        const head = away ? 1.2 + long - life * (1.3 + long) : life * (1.3 + long) - 0.1
        ctx.strokeStyle = away ? colors[2] : dark ? colors[rand(i + 40) > 0.55 ? 1 : 0] : colors[1]
        // The wide pass is the bloom around the light, the thin one is the light itself.
        for (const [thick, alpha] of [[5, 0.1], [1, 0.9]]) {
          for (let j = 0; j < pieces; j++) {
            const a = head + ((away ? 1 : -1) * j * long) / pieces
            const b = head + ((away ? 1 : -1) * (j + 1.04) * long) / pieces
            if (Math.min(a, b) < 0 || Math.max(a, b) > 1.12) continue
            ctx.globalAlpha = Math.sin(((j + 0.5) / pieces) * Math.PI) ** 0.6 * alpha * Math.min(1, 0.25 + a * 1.1)
            ctx.lineWidth = (0.5 + a ** 3 * 2.6) * thick
            ctx.beginPath()
            ctx.moveTo(...at(lane, a))
            ctx.lineTo(...at(lane, b))
            ctx.stroke()
          }
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
