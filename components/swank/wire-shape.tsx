import * as React from "react"

import { CanvasStage, type Draw } from "@/components/swank/canvas-stage"
import { cn } from "@/lib/utils"

type Point = [number, number, number]
const signs = [-1, 1]

function solid(points: Point[]): { points: Point[]; edges: [number, number][] } {
  const scaled = points.map((p) => p.map((v) => v / Math.hypot(...points[0])) as Point)
  const far = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
  const pairs = scaled.flatMap((_, i) => scaled.slice(i + 1).map((__, j): [number, number] => [i, i + 1 + j]))
  const shortest = Math.min(...pairs.map(([i, j]) => far(scaled[i], scaled[j])))
  return { points: scaled, edges: pairs.filter(([i, j]) => far(scaled[i], scaled[j]) < shortest * 1.01) }
}

const shapes = {
  icosahedron: () => solid(signs.flatMap((a) => signs.flatMap((b): Point[] => [[0, a, b * 1.618], [a, b * 1.618, 0], [b * 1.618, 0, a]]))),
  cube: () => solid(signs.flatMap((x) => signs.flatMap((y) => signs.map((z): Point => [x, y, z])))),
  octahedron: () => solid(signs.flatMap((s): Point[] => [[s, 0, 0], [0, s, 0], [0, 0, s]])),
  torus: () => {
    const [around, tube] = [24, 10]
    const points: Point[] = []
    const edges: [number, number][] = []
    for (let i = 0; i < around; i++) for (let j = 0; j < tube; j++) {
      const [u, v] = [(i / around) * Math.PI * 2, (j / tube) * Math.PI * 2]
      const r = 0.7 + 0.3 * Math.cos(v)
      points.push([r * Math.cos(u), r * Math.sin(u), 0.3 * Math.sin(v)])
      edges.push([i * tube + j, i * tube + ((j + 1) % tube)], [i * tube + j, ((i + 1) % around) * tube + j])
    }
    return { points, edges }
  },
}

/** A turning wireframe you can drag to spin. */
export function WireShape({ shape = "icosahedron", className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { shape?: keyof typeof shapes }) {
  const create = (): Draw => {
    const { points, edges } = shapes[shape]()
    const last = { x: 0, y: 0, held: false }
    let [ax, ay, vx, vy] = [0.5, 0.4, 0.25, 0.4]
    return ({ ctx, width, height, delta, pointer, color }) => {
      if (pointer.down && last.held && delta) {
        vy = (pointer.x - last.x) / 110 / delta
        vx = -(pointer.y - last.y) / 110 / delta
      } else if (!pointer.down) {
        vx += (0.25 - vx) * Math.min(1, delta)
        vy += (0.4 - vy) * Math.min(1, delta)
      }
      Object.assign(last, { x: pointer.x, y: pointer.y, held: pointer.down })
      ax += vx * delta
      ay += vy * delta
      const [cx, sx, cy, sy] = [Math.cos(ax), Math.sin(ax), Math.cos(ay), Math.sin(ay)]
      const radius = Math.min(width, height) * 0.4
      const flat = points.map(([x, y, z]) => {
        const [x1, z1] = [x * cy + z * sy, z * cy - x * sy]
        const [y2, z2] = [y * cx - z1 * sx, y * sx + z1 * cx]
        const near = 3.2 / (3.2 - z2)
        return [width / 2 + x1 * radius * near, height / 2 + y2 * radius * near, z2]
      })
      ctx.strokeStyle = ctx.fillStyle = color
      ctx.lineCap = "round"
      for (const [i, j] of edges) {
        const [a, b] = [flat[i], flat[j]]
        const near = ((a[2] + b[2]) / 2 + 1) / 2
        ctx.globalAlpha = 0.12 + near * 0.88
        ctx.lineWidth = 0.6 + near * 1.3
        ctx.beginPath()
        ctx.moveTo(a[0], a[1])
        ctx.lineTo(b[0], b[1])
        ctx.stroke()
      }
      if (points.length < 40) for (const [x, y, z] of flat) {
        ctx.globalAlpha = 0.2 + ((z + 1) / 2) * 0.8
        ctx.beginPath()
        ctx.arc(x, y, 2 + z * 1.2, 0, 7)
        ctx.fill()
      }
    }
  }
  return (
    <div role="img" aria-label={`Turning ${shape}`} className={cn("relative size-56 cursor-grab touch-none active:cursor-grabbing", className)} {...props}>
      <CanvasStage key={shape} create={create} />
    </div>
  )
}
