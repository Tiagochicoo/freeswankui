import { CanvasStage, rand, softDot, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Two arms of stars around a warm middle, seen from the side. */
export function SpiralGalaxy({ colors = ["#fcd34d", "#c084fc", "#60a5fa"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const glows = colors.map(softDot)
    let lean = 0.42
    return ({ ctx, width, height, time, delta, pointer, dark }) => {
      const reach = Math.min(width * 0.62, height * 1.05)
      lean += (0.42 + (pointer.over ? (pointer.y / height - 0.5) * 0.4 : 0) - lean) * Math.min(1, delta * 3)
      if (dark) ctx.globalCompositeOperation = "lighter"
      ctx.translate(width / 2, height / 2)
      ctx.rotate(-0.16)
      const stamp = (glow: HTMLCanvasElement, size: number, alpha: number) => {
        ctx.globalAlpha = alpha
        ctx.drawImage(glow, -size, -size * lean, size * 2, size * 2 * lean)
      }
      stamp(glows[2], reach * 1.05, dark ? 0.3 : 0.2)
      stamp(glows[1], reach * 0.7, dark ? 0.24 : 0.16)
      for (let i = 0; i < 3000; i++) {
        const r = rand(i) ** 1.35
        const loose = (rand(i + 2000) + rand(i + 4000) + rand(i + 5000) - 1.5) * (0.95 - r * 0.45)
        const angle = (i % 2) * Math.PI + Math.log(r + 0.12) * 3 + loose + time * speed * 0.06 + Math.sin(time * speed * 0.2 + i) * 0.03
        const lift = (rand(i + 6000) - 0.5) * 30 * Math.exp(-r * 5)
        const twinkle = 0.75 + 0.25 * Math.sin(time * speed * 1.5 + i)
        const big = rand(i + 8000) ** 14
        ctx.fillStyle = r < 0.16 ? colors[0] : dark && i % 7 === 0 ? "white" : colors[i % 5 < 3 ? 2 : 1]
        ctx.globalAlpha = (0.3 + rand(i + 7000) * 0.6) * (1 - r * 0.55) * twinkle
        const size = 0.8 + rand(i + 9000) * 0.7 + big * 1.6
        ctx.fillRect(Math.cos(angle) * r * reach, Math.sin(angle) * r * reach * lean + lift, size, size)
      }
      stamp(glows[0], reach * 0.34, dark ? 0.75 : 0.6)
      stamp(glows[0], reach * 0.13, 0.9)
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
