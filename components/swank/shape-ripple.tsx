import { CanvasStage, rand, type BackdropProps, type Draw } from "@/components/swank/canvas-stage"

/** Circles, squares and triangles that swell as a ripple passes. */
export function ShapeRipple({ colors = ["#fb7185", "#fbbf24", "#60a5fa"], speed = 1, className }: BackdropProps) {
  const create = (): Draw => {
    const ripples: { x: number; y: number; born: number; strong: number }[] = []
    let [lastX, lastY, next] = [0, 0, 0]
    return ({ ctx, width, height, time, pointer }) => {
      const t = time * speed
      const gap = 22
      if (speed && pointer.over && Math.hypot(pointer.x - lastX, pointer.y - lastY) > 44) {
        ;[lastX, lastY] = [pointer.x, pointer.y]
        ripples.push({ x: lastX, y: lastY, born: t, strong: 0.8 })
      }
      if (t > next) {
        const n = Math.floor(t * 3)
        // The first two are already under way, so the grid is never empty.
        if (!next) ripples.push({ x: width * 0.2, y: height * 0.8, born: t - 1.5, strong: 1 })
        ripples.push({ x: (0.1 + rand(n) * 0.8) * width, y: (0.1 + rand(n + 50) * 0.8) * height, born: next ? t : t - 0.7, strong: 1 })
        next = t + 2.1
      }
      while (ripples.length > 14 || (ripples[0] && t - ripples[0].born > 5.5)) ripples.shift()
      for (let row = 0; row * gap < height + gap; row++) {
        for (let col = 0; col * gap < width + gap; col++) {
          const [x, y] = [col * gap + (width % gap) / 2, row * gap + (height % gap) / 2]
          let force = 0
          for (const ripple of ripples) {
            const age = t - ripple.born
            const front = Math.hypot(x - ripple.x, y - ripple.y) - age * 115
            // Short in front, longer behind, like a real wave.
            force += ripple.strong * Math.min(1, age * 3) * Math.exp(-((front / (front > 0 ? 26 : 62)) ** 2)) * Math.exp(-age * 0.55)
          }
          force = Math.min(1, force)
          const size = 1.1 + force * 7.6
          const kind = Math.floor(rand(row * 57 + col) * 3)
          ctx.fillStyle = colors[Math.floor(rand(row * 91 + col * 3) * 3)]
          ctx.globalAlpha = 0.2 + force * 0.8
          ctx.beginPath()
          if (kind === 0) ctx.arc(x, y, size, 0, 7)
          else {
            const corners = kind === 1 ? 4 : 3
            for (let i = 0; i < corners; i++) {
              const angle = (i / corners) * Math.PI * 2 + force * 1.6 + (kind === 1 ? Math.PI / 4 : -Math.PI / 2)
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
