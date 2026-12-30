import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Circles, squares and triangles that swell as a ripple passes. */
export function ShapeRipple({ colors = ["#f43f5e", "#f59e0b", "#3b82f6"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const ripples: { x: number; y: number; born: number }[] = []
    let [lastX, lastY, next] = [0, 0, 0]
    return ({ ctx, width, height, time, pointer }) => {
      const gap = 24
      if (pointer.over && Math.hypot(pointer.x - lastX, pointer.y - lastY) > 40) {
        ;[lastX, lastY] = [pointer.x, pointer.y]
        ripples.push({ x: lastX, y: lastY, born: time })
      } else if (time > next) {
        next = time + 1.6
        const n = Math.floor(time)
        ripples.push({ x: rand(n) * width, y: rand(n + 50) * height, born: time - (n < 7 ? 0.7 : 0) })
      }
      while (ripples.length > 12 || (ripples[0] && time - ripples[0].born > 3)) ripples.shift()
      for (let row = 0; row * gap < height + gap; row++) {
        for (let col = 0; col * gap < width + gap; col++) {
          const [x, y] = [col * gap + (width % gap) / 2, row * gap + (height % gap) / 2]
          let force = 0
          for (const ripple of ripples) {
            const age = (time - ripple.born) * speed
            force += Math.exp(-(((Math.hypot(x - ripple.x, y - ripple.y) - age * 150) / 32) ** 2)) * Math.exp(-age * 1.1)
          }
          const size = 1.3 + Math.min(force, 1.2) * 7.5
          const kind = Math.floor(rand(row * 57 + col) * 3)
          ctx.fillStyle = colors[Math.floor(rand(row * 91 + col * 3) * 3)]
          ctx.globalAlpha = 0.22 + Math.min(1, force) * 0.78
          ctx.beginPath()
          if (kind === 0) ctx.arc(x, y, size, 0, 7)
          else {
            const corners = kind === 1 ? 4 : 3
            for (let i = 0; i < corners; i++) {
              const angle = (i / corners) * Math.PI * 2 + force * 2 + (kind === 1 ? Math.PI / 4 : -Math.PI / 2)
              ctx.lineTo(x + Math.cos(angle) * size * 1.2, y + Math.sin(angle) * size * 1.2)
            }
          }
          ctx.fill()
        }
      }
    }
  }
  return <CanvasStage key={`${colors.join()} ${speed}`} create={create} className={className} />
}
