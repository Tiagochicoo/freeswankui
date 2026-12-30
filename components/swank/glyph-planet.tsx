import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** A shaded, turning planet typed out in characters. */
export function GlyphPlanet({ colors = ["#94a3b8", "#10b981", "#3b82f6"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const shades = " .,:;-=+*oO#%@"
    const sun = { x: -0.6, y: -0.55 }
    return ({ ctx, width, height, time, delta, pointer, still }) => {
      const [w, h] = [7, 11]
      const radius = Math.min(width, height) * 0.46
      const goal = pointer.over ? { x: (pointer.x - width / 2) / radius, y: (pointer.y - height / 2) / radius } : { x: -0.75 + 0.5 * Math.sin(time * speed * 0.12), y: -0.55 }
      const ease = still ? 1 : Math.min(1, delta * 4)
      sun.x += (goal.x - sun.x) * ease
      sun.y += (goal.y - sun.y) * ease
      const long = Math.hypot(sun.x, sun.y, 0.75)
      ctx.font = "600 11px ui-monospace, monospace"
      ctx.textAlign = "center"
      for (let y = -radius; y <= radius; y += h) {
        for (let x = -radius; x <= radius; x += w) {
          const [u, v] = [x / radius, y / radius]
          const rest = 1 - u * u - v * v
          if (rest < 0) continue
          const z = Math.sqrt(rest)
          const around = Math.atan2(u, z) + time * speed * 0.18
          // Land and sea come from a few waves that wrap around the ball.
          const land = Math.sin(around * 2 + Math.sin(v * 4) * 1.4) + Math.sin(around * 3 - v * 5.2 + 1) * 0.7 + Math.sin(v * 9 + around * 5) * 0.3
          const light = Math.max(0, (u * sun.x + v * sun.y + z * 0.75) / long)
          const rim = (1 - z) ** 3 * light
          const shade = light ** 1.15 * (land > 0.25 ? 1 : 0.5) + rim * 0.5
          // Each cell changes its character at its own moment, or whole rows would flicker at once.
          const grit = rand(Math.round(x / w) * 57 + Math.round(y / h) * 131) - 0.5
          const ice = Math.abs(v) > 0.86 + Math.sin(around * 4) * 0.03
          ctx.fillStyle = colors[ice ? 0 : land > 0.25 ? 1 : 2]
          ctx.globalAlpha = 0.14 + Math.min(1, shade * 1.15) * 0.86
          ctx.fillText(shades[Math.min(13, 1 + Math.floor(shade * 13 + grit))], width / 2 + x, height / 2 + y + 4)
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
