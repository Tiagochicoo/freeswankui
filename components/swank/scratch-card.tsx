import * as React from "react"

import { cn } from "@/lib/utils"

type Crumb = { x: number; y: number; vx: number; vy: number; turn: number; size: number; age: number }

/** Silver ink over a fine printed pattern, the way lottery tickets are made. */
function printFoil(w: number, h: number, scale: number, hint: string, font: string) {
  const sheet = Object.assign(document.createElement("canvas"), { width: w * scale, height: h * scale })
  const ctx = sheet.getContext("2d")!
  ctx.scale(scale, scale)
  const metal = ctx.createLinearGradient(0, 0, w, h)
  ;["#aeb0b8", "#d5d7dc", "#b9bbc3", "#e2e3e7", "#a6a8b1"].forEach((color, i) => metal.addColorStop(i / 4, color))
  ctx.fillStyle = metal
  ctx.fillRect(0, 0, w, h)
  // Rosettes: rings that wave, laid over each other.
  ctx.lineWidth = 0.6
  for (const [cx, cy, light] of [[w * 0.08, h * 0.5, true], [w * 0.92, h * 0.5, false], [w * 0.5, h * 1.25, true]] as const) {
    ctx.strokeStyle = light ? "rgb(255 255 255 / 0.5)" : "rgb(60 62 74 / 0.16)"
    for (let r = 8; r < w * 0.62; r += 5) {
      ctx.beginPath()
      for (let a = 0; a <= 180; a++) {
        const angle = (a / 90) * Math.PI
        const reach = r + Math.sin(angle * 12 + r * 0.05) * 5
        ctx.lineTo(cx + Math.cos(angle) * reach, cy + Math.sin(angle) * reach)
      }
      ctx.stroke()
    }
  }
  // The ink is grainy.
  for (let i = 0; i < (w * h) / 7; i++) {
    ctx.fillStyle = i % 2 ? "rgb(255 255 255 / 0.22)" : "rgb(30 32 44 / 0.1)"
    ctx.fillRect(Math.random() * w, Math.random() * h, 0.8, 0.8)
  }
  if (hint) {
    ctx.font = `600 14px ${font}`
    const wide = ctx.measureText(hint).width + 36
    ctx.beginPath()
    ctx.roundRect((w - wide) / 2, h / 2 - 17, wide, 34, 17)
    ctx.fillStyle = "rgb(247 247 249 / 0.82)"
    ctx.fill()
    ctx.fillStyle = "#33343c"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText(hint, w / 2, h / 2 + 0.5)
  }
  return sheet
}

/** A foil you rub away to see what is under it. A button does the same for the keyboard. */
export function ScratchCard({
  hint = "Scratch here",
  brush = 34,
  threshold = 0.45,
  revealed = false,
  onReveal,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  hint?: string
  /** Width of the scratch in pixels. */
  brush?: number
  /** Share of the foil, from 0 to 1, that has to go before the rest fades. */
  threshold?: number
  /** Starts, or turns, the card open. Give it a new key to print a new foil. */
  revealed?: boolean
  onReveal?: () => void
}) {
  const foil = React.useRef<HTMLCanvasElement>(null)
  const dust = React.useRef<HTMLCanvasElement>(null)
  const rubbing = React.useRef(false)
  const [done, setDone] = React.useState(false)
  const open = done || revealed
  const finish = React.useRef(() => {})
  React.useEffect(() => {
    finish.current = () => {
      if (open) return
      setDone(true)
      onReveal?.()
    }
  })

  React.useEffect(() => {
    const [canvas, crumbs] = [foil.current!, dust.current!]
    const ctx = canvas.getContext("2d")
    const air = crumbs.getContext("2d")
    if (!ctx || !air) return
    const still = matchMedia("(prefers-reduced-motion: reduce)")
    const mask = document.createElement("canvas")
    const cut = mask.getContext("2d", { willReadFrequently: true })!
    let sheet: HTMLCanvasElement | null = null
    let [w, h, scale] = [0, 0, 1]
    let last: { x: number; y: number } | null = null
    let light = { x: 0.3, y: 0.2 }
    let bits: Crumb[] = []
    let frame = 0

    const paint = () => {
      if (!sheet) return
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.globalCompositeOperation = "source-over"
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(sheet, 0, 0)
      ctx.scale(scale, scale)
      // The light slides over the foil as the pointer moves.
      const at = light.x * w * 1.4 - w * 0.2
      const shine = ctx.createLinearGradient(at - w * 0.4, 0, at + w * 0.4, h * 0.7)
      shine.addColorStop(0, "rgb(255 255 255 / 0)")
      shine.addColorStop(0.38, "rgb(196 222 255 / 0.3)")
      shine.addColorStop(0.5, "rgb(255 255 255 / 0.75)")
      shine.addColorStop(0.62, "rgb(255 216 236 / 0.3)")
      shine.addColorStop(1, "rgb(255 255 255 / 0)")
      ctx.fillStyle = shine
      ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = "destination-out"
      ctx.drawImage(mask, 0, 0, w, h)
    }
    const fall = () => {
      air.setTransform(scale, 0, 0, scale, 0, 0)
      air.clearRect(0, 0, w, crumbs.clientHeight)
      bits = bits.filter((bit) => bit.age < 1)
      for (const bit of bits) {
        bit.age += 0.022
        bit.vy += 0.28
        bit.x += bit.vx
        bit.y += bit.vy
        bit.turn += bit.vx * 0.12
        air.save()
        air.translate(bit.x, bit.y)
        air.rotate(bit.turn)
        air.globalAlpha = 1 - bit.age ** 3
        air.fillStyle = Math.sin(bit.turn * 3) > 0 ? "#8f919b" : "#c9cbd2"
        air.fillRect(-bit.size, -bit.size / 3, bit.size * 2, bit.size * 0.7)
        air.restore()
      }
      frame = bits.length ? requestAnimationFrame(fall) : 0
    }
    const rub = (x: number, y: number) => {
      const from = last ?? { x, y }
      const far = Math.hypot(x - from.x, y - from.y)
      cut.globalCompositeOperation = "source-over"
      cut.lineCap = "round"
      cut.lineWidth = brush * 0.72
      cut.beginPath()
      cut.moveTo(from.x, from.y)
      cut.lineTo(x + 0.01, y)
      cut.stroke()
      // A coin leaves a ragged edge.
      for (let i = 0; i <= far; i += 1.6) {
        const [px, py] = [from.x + ((x - from.x) * i) / (far || 1), from.y + ((y - from.y) * i) / (far || 1)]
        const angle = Math.random() * Math.PI * 2
        const reach = brush * (0.29 + Math.random() * 0.13)
        cut.beginPath()
        cut.ellipse(px + Math.cos(angle) * reach, py + Math.sin(angle) * reach, 0.8 + Math.random() * 2, 0.8 + Math.random() * 2, angle, 0, 7)
        cut.fill()
      }
      if (!still.matches && far > 1 && bits.length < 160)
        for (let i = 0; i < Math.min(5, far / 4); i++) bits.push({ x: x + (Math.random() - 0.5) * brush, y: y + (Math.random() - 0.5) * brush * 0.6, vx: (x - from.x) * 0.08 + (Math.random() - 0.5) * 2.4, vy: -Math.random() * 2.2, turn: Math.random() * 6, size: 0.8 + Math.random() * 1.9, age: 0 })
      if (!frame && bits.length) frame = requestAnimationFrame(fall)
      last = { x, y }
    }
    const check = () => {
      last = null
      rubbing.current = false
      const data = cut.getImageData(0, 0, mask.width, mask.height).data
      let [clear, seen] = [0, 0]
      for (let i = 3; i < data.length; i += 4 * 97, seen++) if (data[i] > 120) clear++
      if (clear / seen > threshold) finish.current()
    }
    const spot = (event: PointerEvent) => {
      const area = canvas.getBoundingClientRect()
      return { x: ((event.clientX - area.left) / area.width) * w, y: ((event.clientY - area.top) / area.height) * h }
    }
    const down = (event: PointerEvent) => {
      if (event.button) return
      canvas.setPointerCapture(event.pointerId)
      rubbing.current = true
      const at = spot(event)
      rub(at.x, at.y)
      paint()
    }
    const move = (event: PointerEvent) => {
      const at = spot(event)
      light = { x: at.x / w, y: at.y / h }
      if (rubbing.current) for (const step of event.getCoalescedEvents?.() ?? [event]) rub(spot(step).x, spot(step).y)
      paint()
    }
    const up = () => rubbing.current && check()

    const size = () => {
      const [nw, nh] = [canvas.clientWidth, canvas.clientHeight]
      if (!nw || !nh || (nw === w && nh === h)) return
      const old = w ? Object.assign(document.createElement("canvas"), { width: mask.width, height: mask.height }) : null
      old?.getContext("2d")!.drawImage(mask, 0, 0)
      ;[w, h, scale] = [nw, nh, Math.min(devicePixelRatio || 1, 2)]
      Object.assign(canvas, { width: w * scale, height: h * scale })
      Object.assign(mask, { width: w * scale, height: h * scale })
      Object.assign(crumbs, { width: w * scale, height: crumbs.clientHeight * scale })
      cut.setTransform(1, 0, 0, 1, 0, 0)
      if (old) cut.drawImage(old, 0, 0, mask.width, mask.height)
      cut.scale(scale, scale)
      sheet = printFoil(w, h, scale, hint, getComputedStyle(canvas).fontFamily)
      paint()
    }
    const sizes = new ResizeObserver(size)
    sizes.observe(canvas)
    canvas.addEventListener("pointerdown", down)
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerup", up)
    canvas.addEventListener("pointercancel", up)
    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      canvas.removeEventListener("pointerdown", down)
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerup", up)
      canvas.removeEventListener("pointercancel", up)
    }
  }, [hint, brush, threshold])

  return (
    <div className={cn("relative h-44 w-80 max-w-full rounded-2xl bg-card ring-1 ring-border", className)} {...props}>
      <div inert={!open} className="flex size-full flex-col items-center justify-center overflow-hidden rounded-[inherit] text-center">{children}</div>
      <div className={cn("absolute inset-0 overflow-hidden rounded-[inherit] transition-opacity duration-700 motion-reduce:transition-none", open && "pointer-events-none opacity-0")}>
        {/* The shadow gives the foil a thickness where it is cut. */}
        <canvas ref={foil} aria-hidden className="absolute inset-0 size-full cursor-grab touch-none [filter:drop-shadow(0_1px_0.5px_rgb(0_0_0/0.45))] active:cursor-grabbing" />
      </div>
      <canvas ref={dust} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[calc(100%+4rem)] w-full" />
      {!open && <button type="button" onClick={() => finish.current()} className="absolute right-3 bottom-3 rounded-lg bg-background px-3 py-1.5 text-xs font-medium text-foreground shadow-sm outline-none not-focus-visible:sr-only focus-visible:ring-2 focus-visible:ring-ring">Reveal</button>}
    </div>
  )
}
