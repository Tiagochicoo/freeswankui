import { CanvasStage, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** A shaded, turning planet typed out in characters. */
export function GlyphPlanet({ colors = ["#71717a", "#f59e0b", "#fb7185"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const shades = ".,:-=+*oO#%@"
    return ({ ctx, width, height, time, pointer }) => {
      const [w, h] = [7.5, 11]
      const radius = Math.min(width, height) * 0.43
      const sun = pointer.over ? [(pointer.x - width / 2) / radius, (pointer.y - height / 2) / radius, 0.7] : [Math.cos(time * speed * 0.25) * 0.9, -0.5, 0.7]
      const long = Math.hypot(...sun)
      ctx.font = "11px ui-monospace, monospace"
      ctx.textAlign = "center"
      for (let y = -radius; y <= radius; y += h) {
        for (let x = -radius; x <= radius; x += w) {
          const [u, v] = [x / radius, y / radius]
          const rest = 1 - u * u - v * v
          if (rest < 0) continue
          const z = Math.sqrt(rest)
          const around = Math.atan2(u, z) + time * speed * 0.3
          const band = 0.5 + 0.5 * Math.sin(v * 13 + Math.sin(around * 3 + v * 5) * 0.9)
          const light = Math.max(0.04, (u * sun[0] + v * sun[1] + z * sun[2]) / long)
          const shade = light * (0.55 + band * 0.45)
          ctx.fillStyle = colors[band > 0.72 ? 1 : band < 0.2 ? 2 : 0]
          ctx.globalAlpha = 0.2 + shade * 0.8
          ctx.fillText(shades[Math.min(11, Math.floor(shade * 12))], width / 2 + x, height / 2 + y + 4)
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
