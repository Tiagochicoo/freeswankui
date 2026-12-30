import { CanvasStage } from "@/components/swank/canvas-stage"

export default function Demo() {
  return (
    <div className="relative h-60 w-full max-w-lg overflow-hidden rounded-2xl ring-1 ring-border">
      <CanvasStage
        create={() => ({ ctx, width, height, time, color, pointer }) => {
          ctx.fillStyle = color
          for (let i = 0; i < 40; i++) {
            const x = ((i + 0.5) / 40) * width
            const lift = pointer.over ? 40 * Math.exp(-(((pointer.x - x) / 50) ** 2)) : 0
            const size = 24 + 18 * Math.sin(time * 2 + i * 0.35) + lift
            ctx.globalAlpha = 0.25 + size / 120
            ctx.fillRect(x - 1.5, height / 2 - size, 3, size * 2)
          }
        }}
      />
    </div>
  )
}
