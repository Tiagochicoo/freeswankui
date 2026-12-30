import * as React from "react"

import { cn } from "@/lib/utils"

type Point = { x: number; y: number; width: number }

/** A place to sign. The ink follows the text color, and gets thinner the faster you go. */
export function SignaturePad({ onChange, label = "Signature", className, ...props }: Omit<React.ComponentProps<"div">, "onChange"> & { onChange?: (image: string | null) => void; label?: string }) {
  const pad = React.useRef<HTMLCanvasElement>(null)
  const strokes = React.useRef<Point[][]>([])
  const [signed, setSigned] = React.useState(false)
  const paint = React.useCallback(() => {
    const canvas = pad.current!
    const scale = devicePixelRatio || 1
    canvas.width = canvas.clientWidth * scale
    canvas.height = canvas.clientHeight * scale
    const ctx = canvas.getContext("2d")!
    ctx.scale(scale, scale)
    ctx.strokeStyle = ctx.fillStyle = getComputedStyle(canvas).color
    ctx.lineCap = "round"
    for (const stroke of strokes.current) {
      if (stroke.length === 1) {
        ctx.beginPath()
        ctx.arc(stroke[0].x, stroke[0].y, 1.8, 0, 7)
        ctx.fill()
      }
      for (let i = 1; i < stroke.length; i++) {
        const [a, b, c] = [stroke[Math.max(0, i - 2)], stroke[i - 1], stroke[i]]
        ctx.lineWidth = c.width
        ctx.beginPath()
        ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2)
        ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2)
        ctx.stroke()
      }
    }
  }, [])
  React.useEffect(() => {
    const sizes = new ResizeObserver(paint)
    const themes = new MutationObserver(paint)
    sizes.observe(pad.current!)
    themes.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] })
    return () => {
      sizes.disconnect()
      themes.disconnect()
    }
  }, [paint])
  const at = (event: React.PointerEvent): Point => {
    const box = pad.current!.getBoundingClientRect()
    const [x, y] = [event.clientX - box.left, event.clientY - box.top]
    const last = strokes.current.at(-1)?.at(-1)
    const speed = last ? Math.hypot(x - last.x, y - last.y) : 0
    return { x, y, width: (last?.width ?? 2.6) * 0.75 + Math.max(1, 4 - speed * 0.16) * 0.25 }
  }
  return (
    <div className={cn("relative h-44 w-full max-w-md rounded-xl bg-card text-foreground ring-1 ring-border", className)} {...props}>
      <canvas
        ref={pad}
        role="img"
        aria-label={signed ? `${label}, signed` : `${label}, empty`}
        className="absolute inset-0 size-full cursor-crosshair touch-none rounded-[inherit]"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          strokes.current.push([])
          strokes.current.at(-1)!.push({ ...at(event), width: 2.6 })
          setSigned(true)
          paint()
        }}
        onPointerMove={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
          strokes.current.at(-1)!.push(at(event))
          paint()
        }}
        onPointerUp={() => onChange?.(pad.current!.toDataURL("image/png"))}
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-5 bottom-10 border-t border-dashed border-border" />
      <div className="pointer-events-none absolute inset-x-5 bottom-2.5 flex items-center justify-between text-xs text-muted-foreground">
        <span>{signed ? "Signed" : "Sign above the line"}</span>
        <button
          type="button"
          disabled={!signed}
          className="pointer-events-auto rounded px-1.5 py-0.5 font-medium text-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:invisible"
          onClick={() => {
            strokes.current = []
            setSigned(false)
            paint()
            onChange?.(null)
          }}
        >
          Clear
        </button>
      </div>
    </div>
  )
}
