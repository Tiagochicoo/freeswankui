import * as React from "react"

import { cn } from "@/lib/utils"

/** A foil you rub away to see what is under it. A button does the same for the keyboard. */
export function ScratchCard({ hint = "Scratch here", onReveal, className, children, ...props }: React.ComponentProps<"div"> & { hint?: string; onReveal?: () => void }) {
  const foil = React.useRef<HTMLCanvasElement>(null)
  const last = React.useRef<{ x: number; y: number } | null>(null)
  const [open, setOpen] = React.useState(false)
  React.useEffect(() => {
    const canvas = foil.current
    if (!canvas) return
    const [w, h, scale] = [canvas.clientWidth, canvas.clientHeight, devicePixelRatio || 1]
    Object.assign(canvas, { width: w * scale, height: h * scale })
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!
    ctx.scale(scale, scale)
    const metal = ctx.createLinearGradient(0, 0, w, h)
    ;["#a1a1aa", "#e4e4e7", "#a1a1aa", "#d4d4d8", "#8b8b94"].forEach((color, i) => metal.addColorStop(i / 4, color))
    ctx.fillStyle = metal
    ctx.fillRect(0, 0, w, h)
    ctx.globalAlpha = 0.16
    for (let i = 0; i < (w * h) / 26; i++) {
      ctx.fillStyle = i % 2 ? "#fff" : "#000"
      ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1)
    }
    ctx.globalAlpha = 1
    ctx.fillStyle = "#3f3f46"
    ctx.font = `600 15px ${getComputedStyle(canvas).fontFamily}`
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText(hint, w / 2, h / 2)
    ctx.globalCompositeOperation = "destination-out"
    ctx.lineCap = "round"
    ctx.lineWidth = 34
  }, [hint])
  const reveal = () => {
    if (open) return
    setOpen(true)
    onReveal?.()
  }
  const rub = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const at = { x: event.clientX - box.left, y: event.clientY - box.top }
    const ctx = event.currentTarget.getContext("2d")!
    const from = last.current ?? at
    ctx.beginPath()
    ctx.moveTo(from.x, from.y)
    ctx.lineTo(at.x + 0.01, at.y)
    ctx.stroke()
    last.current = at
  }
  const check = () => {
    last.current = null
    const canvas = foil.current!
    const data = canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height).data
    let [clear, seen] = [0, 0]
    for (let i = 3; i < data.length; i += 4 * 97, seen++) if (data[i] < 40) clear++
    if (clear / seen > 0.45) reveal()
  }
  return (
    <div className={cn("relative h-44 w-80 max-w-full overflow-hidden rounded-2xl bg-card ring-1 ring-border", className)} {...props}>
      <div inert={!open} className="flex size-full flex-col items-center justify-center text-center">{children}</div>
      <canvas
        ref={foil}
        aria-hidden
        className={cn("absolute inset-0 size-full cursor-grab touch-none transition-opacity duration-700 active:cursor-grabbing motion-reduce:transition-none", open && "pointer-events-none opacity-0")}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          rub(event)
        }}
        onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && rub(event)}
        onPointerUp={check}
        onPointerCancel={check}
      />
      {!open && <button type="button" onClick={reveal} className="absolute right-3 bottom-3 rounded-md bg-background px-2.5 py-1 text-xs font-medium not-focus-visible:sr-only focus-visible:ring-2 focus-visible:ring-ring">Reveal</button>}
    </div>
  )
}
