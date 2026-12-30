import * as React from "react"
import { Eraser, Undo2 } from "lucide-react"

import { cn } from "@/lib/utils"

type Point = { x: number; y: number; width: number }

/** Turns [x, y] pairs into points whose width follows the speed, as if a pen drew them. */
function ink(pairs: [number, number][]) {
  let width = 2.4
  return pairs.map(([x, y], i): Point => {
    const speed = i ? Math.hypot(x - pairs[i - 1][0], y - pairs[i - 1][1]) : 0
    width = width * 0.75 + Math.max(1, 4 - speed * 0.16) * 0.25
    return { x, y, width }
  })
}

/** A place to sign. The ink follows the text color, and gets thinner the faster you go. */
export function SignaturePad({
  onChange,
  label = "Signature",
  hint = "Sign above the line",
  defaultStrokes,
  disabled = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  /** A PNG as a data URL, or null once it is empty. */
  onChange?: (image: string | null) => void
  label?: string
  hint?: string
  /** Lines to begin with, each a list of [x, y] in pixels. */
  defaultStrokes?: [number, number][][]
  disabled?: boolean
}) {
  const pad = React.useRef<HTMLCanvasElement>(null)
  const strokes = React.useRef<Point[][] | null>(null)
  strokes.current ??= (defaultStrokes ?? []).map(ink)
  const lines = strokes.current
  const [count, setCount] = React.useState(lines.length)
  const signed = count > 0
  const paint = React.useCallback(() => {
    const canvas = pad.current!
    const scale = devicePixelRatio || 1
    canvas.width = canvas.clientWidth * scale
    canvas.height = canvas.clientHeight * scale
    const ctx = canvas.getContext("2d")!
    ctx.scale(scale, scale)
    ctx.strokeStyle = ctx.fillStyle = getComputedStyle(canvas).color
    ctx.lineCap = "round"
    for (const stroke of strokes.current!) {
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
  const at = (event: { clientX: number; clientY: number }): Point => {
    const box = pad.current!.getBoundingClientRect()
    const [x, y] = [event.clientX - box.left, event.clientY - box.top]
    const last = lines.at(-1)?.at(-1)
    const speed = last ? Math.hypot(x - last.x, y - last.y) : 0
    return { x, y, width: (last?.width ?? 2.6) * 0.75 + Math.max(1, 4 - speed * 0.16) * 0.25 }
  }
  const changed = () => {
    setCount(lines.length)
    onChange?.(lines.length ? pad.current!.toDataURL("image/png") : null)
  }
  const cut = (from: number) => {
    lines.splice(from)
    paint()
    changed()
  }
  const tool = "pointer-events-auto relative flex size-8 pointer-coarse:after:absolute pointer-coarse:after:-inset-1 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:invisible"
  return (
    <div className={cn("relative h-48 w-full max-w-md rounded-2xl bg-card text-foreground shadow-[inset_0_1px_3px_rgb(0_0_0/0.06)] ring-1 ring-border transition-shadow has-[canvas:active]:ring-2 has-[canvas:active]:ring-ring", disabled && "opacity-60", className)} {...props}>
      <canvas
        ref={pad}
        role="img"
        aria-label={signed ? `${label}, signed` : `${label}, empty`}
        className={cn("absolute inset-0 size-full touch-none rounded-[inherit]", disabled ? "pointer-events-none" : "cursor-crosshair")}
        onPointerDown={(event) => {
          if (event.button) return
          event.currentTarget.setPointerCapture(event.pointerId)
          lines.push([])
          lines.at(-1)!.push({ ...at(event), width: 2.6 })
          setCount(lines.length)
          paint()
        }}
        onPointerMove={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
          const steps = event.nativeEvent.getCoalescedEvents?.() ?? []
          for (const step of steps.length ? steps : [event]) lines.at(-1)!.push(at(step))
          paint()
        }}
        onPointerUp={changed}
        onPointerCancel={changed}
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-5 bottom-13 flex items-end gap-2.5">
        <svg viewBox="0 0 10 10" className="mb-1.5 size-2.5 text-muted-foreground" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="m1 1 8 8M9 1 1 9" /></svg>
        <span className="h-px flex-1 bg-foreground/25" />
      </div>
      <div className="pointer-events-none absolute inset-x-5 bottom-2.5 flex h-8 items-center gap-1 text-xs text-muted-foreground">
        <span className="mr-auto">{signed ? label : hint}</span>
        <button type="button" aria-label="Undo the last stroke" disabled={!signed || disabled} onClick={() => cut(lines.length - 1)} className={tool}><Undo2 aria-hidden className="size-4" /></button>
        <button type="button" aria-label="Clear" disabled={!signed || disabled} onClick={() => cut(0)} className={cn(tool, "-mr-2")}><Eraser aria-hidden className="size-4" /></button>
      </div>
    </div>
  )
}
