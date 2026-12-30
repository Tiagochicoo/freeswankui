"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Slider } from "@/components/swank/slider"
import { cn } from "@/lib/utils"

export type CropShape = { label: string; /** Width divided by height. */ aspect: number; round?: boolean }

export const cropShapes: CropShape[] = [
  { label: "Round", aspect: 1, round: true },
  { label: "Square", aspect: 1 },
  { label: "4:3", aspect: 4 / 3 },
  { label: "16:9", aspect: 16 / 9 },
  { label: "3:4", aspect: 3 / 4 },
]

export type ImageCropperProps = {
  /** An address or an object URL. Pictures from another site need CORS headers, or the browser refuses to export them. */
  src: string
  alt: string
  /** The frames to offer. Pass one to fix the shape. */
  shapes?: CropShape[]
  /** Width of the result in pixels. */
  outputWidth?: number
  /** File type of the result. Round crops are always PNG, so their corners stay clear. */
  outputType?: "image/jpeg" | "image/png" | "image/webp"
  onCrop: (file: Blob, size: { width: number; height: number }) => void
  onCancel?: () => void
  className?: string
}

type View = { x: number; y: number; zoom: number; tilt: number; turns: number; flip: boolean }

const fresh: View = { x: 0.5, y: 0.5, zoom: 1, tilt: 0, turns: 0, flip: false }
const most = 5
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))

export function ImageCropper({
  src,
  alt,
  shapes = cropShapes,
  outputWidth = 1200,
  outputType = "image/jpeg",
  onCrop,
  onCancel,
  className,
}: ImageCropperProps) {
  const stage = React.useRef<HTMLDivElement>(null)
  const image = React.useRef<HTMLImageElement>(null)
  const fingers = React.useRef(new Map<number, { x: number; y: number }>())
  const [shape, setShape] = React.useState(shapes[0].label)
  const [natural, setNatural] = React.useState<{ w: number; h: number }>()
  const [box, setBox] = React.useState({ w: 0, h: 0 })
  const [view, setView] = React.useState(fresh)
  const [moving, setMoving] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [failed, setFailed] = React.useState("")
  const { aspect, round } = shapes.find((one) => one.label === shape) ?? shapes[0]

  React.useLayoutEffect(() => {
    const node = stage.current!
    const measure = () => setBox({ w: node.clientWidth, h: node.clientHeight })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const room = 24
  const width = Math.max(1, Math.min(box.w - room * 2, (box.h - room * 2) * aspect))
  const height = width / aspect
  /** Where the picture sits, with the frame always covered whatever the angle. */
  const place = (v: View) => {
    const angle = ((v.turns * 90 + v.tilt) * Math.PI) / 180
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)]
    const { w, h } = natural ?? { w: 1, h: 1 }
    const needW = width * Math.abs(cos) + height * Math.abs(sin)
    const needH = width * Math.abs(sin) + height * Math.abs(cos)
    const scale = Math.max(needW / w, needH / h) * v.zoom
    const [marginX, marginY] = [needW / 2 / scale / w, needH / 2 / scale / h]
    return { angle, cos, sin, scale, x: clamp(v.x, marginX, 1 - marginX), y: clamp(v.y, marginY, 1 - marginY) }
  }
  const now = place(view)

  const change = (step: (v: View) => View) =>
    setView((old) => {
      const next = step(old)
      const { x, y } = place(next)
      return { ...next, x, y }
    })
  /** Moves the picture by screen pixels. */
  const shift = (v: View, dx: number, dy: number): View => {
    const { cos, sin, scale, x, y } = place(v)
    const { w, h } = natural ?? { w: 1, h: 1 }
    const across = ((dx * cos + dy * sin) / scale) * (v.flip ? -1 : 1)
    return { ...v, x: x - across / w, y: y - (dy * cos - dx * sin) / scale / h }
  }
  /** Zooms while the point under the pointer stays where it is. */
  const zoomAt = (v: View, zoom: number, px: number, py: number): View => {
    const to = clamp(zoom, 1, most)
    const by = to / v.zoom
    return shift({ ...v, zoom: to }, (1 - by) * px, (1 - by) * py)
  }

  const latest = React.useRef(change)
  latest.current = change
  React.useEffect(() => {
    const node = stage.current!
    // React listens to the wheel passively, which would let the page scroll too.
    const wheel = (event: WheelEvent) => {
      event.preventDefault()
      const area = node.getBoundingClientRect()
      latest.current((v) =>
        zoomAt(
          v,
          v.zoom * Math.exp(-event.deltaY * (event.ctrlKey ? 0.01 : 0.0016)),
          event.clientX - area.left - area.width / 2,
          event.clientY - area.top - area.height / 2
        )
      )
    }
    node.addEventListener("wheel", wheel, { passive: false })
    return () => node.removeEventListener("wheel", wheel)
  })

  const lift = (event: React.PointerEvent) => {
    fingers.current.delete(event.pointerId)
    if (!fingers.current.size) setMoving(false)
  }

  const finish = async () => {
    if (!image.current || !natural) return
    setBusy(true)
    setFailed("")
    try {
      const canvas = document.createElement("canvas")
      canvas.width = Math.round(outputWidth)
      canvas.height = Math.round(outputWidth / aspect)
      const ink = canvas.getContext("2d")!
      ink.imageSmoothingQuality = "high"
      if (round) {
        ink.ellipse(canvas.width / 2, canvas.height / 2, canvas.width / 2, canvas.height / 2, 0, 0, Math.PI * 2)
        ink.clip()
      }
      const enlarge = canvas.width / width
      ink.translate(canvas.width / 2, canvas.height / 2)
      ink.scale(enlarge, enlarge)
      ink.rotate(now.angle)
      ink.scale(now.scale * (view.flip ? -1 : 1), now.scale)
      ink.drawImage(image.current, -now.x * natural.w, -now.y * natural.h, natural.w, natural.h)
      const file = await new Promise<Blob | null>((done) => canvas.toBlob(done, round ? "image/png" : outputType, 0.92))
      if (!file) throw new Error("empty")
      onCrop(file, { width: canvas.width, height: canvas.height })
    } catch {
      setFailed("This picture can't be saved. It may come from a site that blocks copies.")
    }
    setBusy(false)
  }

  return (
    <section
      aria-label={`Crop: ${alt}`}
      className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <div
        ref={stage}
        role="group"
        tabIndex={0}
        aria-label="Picture. Move it with the arrow keys, zoom with plus and minus."
        onPointerDown={(event) => {
          if (event.button) return
          event.currentTarget.setPointerCapture(event.pointerId)
          fingers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
          setMoving(true)
        }}
        onPointerMove={(event) => {
          const before = fingers.current.get(event.pointerId)
          if (!before) return
          const at = { x: event.clientX, y: event.clientY }
          const other = [...fingers.current].find(([id]) => id !== event.pointerId)?.[1]
          fingers.current.set(event.pointerId, at)
          if (!other) return change((v) => shift(v, at.x - before.x, at.y - before.y))
          const area = event.currentTarget.getBoundingClientRect()
          const by = Math.hypot(at.x - other.x, at.y - other.y) / Math.max(1, Math.hypot(before.x - other.x, before.y - other.y))
          const middle = { x: (at.x + other.x) / 2 - area.left - area.width / 2, y: (at.y + other.y) / 2 - area.top - area.height / 2 }
          change((v) => zoomAt(shift(v, (at.x - before.x) / 2, (at.y - before.y) / 2), v.zoom * by, middle.x, middle.y))
        }}
        onPointerUp={lift}
        onPointerCancel={lift}
        onKeyDown={(event) => {
          const far = event.shiftKey ? 40 : 8
          const moves: Record<string, (v: View) => View> = {
            ArrowLeft: (v) => shift(v, far, 0),
            ArrowRight: (v) => shift(v, -far, 0),
            ArrowUp: (v) => shift(v, 0, far),
            ArrowDown: (v) => shift(v, 0, -far),
            "+": (v) => zoomAt(v, v.zoom * 1.1, 0, 0),
            "=": (v) => zoomAt(v, v.zoom * 1.1, 0, 0),
            "-": (v) => zoomAt(v, v.zoom / 1.1, 0, 0),
          }
          if (!moves[event.key] || event.metaKey || event.ctrlKey) return
          event.preventDefault()
          change(moves[event.key])
        }}
        className={cn(
          "relative h-72 touch-none overflow-hidden bg-neutral-950 outline-none select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-500 sm:h-80",
          moving ? "cursor-grabbing" : "cursor-grab"
        )}
      >
        <img
          ref={image}
          src={src}
          alt={alt}
          crossOrigin="anonymous"
          draggable={false}
          onLoad={(event) => {
            setNatural({ w: event.currentTarget.naturalWidth, h: event.currentTarget.naturalHeight })
            setView(fresh)
          }}
          onError={() => setFailed("This picture could not be loaded.")}
          className={cn(
            "pointer-events-none absolute top-1/2 left-1/2 max-w-none origin-top-left transition-opacity duration-300",
            !natural && "opacity-0"
          )}
          style={
            natural && {
              width: natural.w,
              height: natural.h,
              transform: `rotate(${now.angle}rad) scale(${now.scale * (view.flip ? -1 : 1)}, ${now.scale}) translate(${-now.x * natural.w}px, ${-now.y * natural.h}px)`,
            }
          }
        />
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_0_999px_rgb(0_0_0/0.62)] ring-1 ring-white/85 transition-[width,height,border-radius] duration-250 ease-out motion-reduce:transition-none",
            round ? "rounded-full" : "rounded-[3px]"
          )}
          style={{ width, height }}
        >
          <div
            className={cn(
              "absolute inset-0 overflow-hidden rounded-[inherit] transition-opacity duration-200",
              moving || view.tilt ? "opacity-100" : "opacity-0"
            )}
          >
            <div className="absolute inset-y-0 left-1/3 w-1/3 border-x border-white/40" />
            <div className="absolute inset-x-0 top-1/3 h-1/3 border-y border-white/40" />
          </div>
        </div>
      </div>
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          {shapes.length > 1 && <SegmentedControl label="Shape" options={shapes.map((one) => one.label)} value={shape} onValueChange={setShape} />}
          <div className="flex gap-1">
            <SwankButton variant="ghost" size="icon" aria-label="Turn left" onClick={() => change((v) => ({ ...v, turns: v.turns - 1 }))}>
              <RotateCcw />
            </SwankButton>
            <SwankButton
              variant="ghost"
              size="icon"
              aria-label="Mirror"
              aria-pressed={view.flip}
              onClick={() => change((v) => ({ ...v, flip: !v.flip, turns: -v.turns, tilt: -v.tilt }))}
            >
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v18M8 7 3 17h5zM16 7l5 10h-5z" />
              </svg>
            </SwankButton>
            <SwankButton variant="ghost" disabled={view === fresh} onClick={() => setView(fresh)}>
              Reset
            </SwankButton>
          </div>
        </div>
        <div className="grid gap-x-8 sm:grid-cols-2">
          <Slider
            label="Zoom"
            min={1}
            max={most}
            step={0.01}
            value={view.zoom}
            onValueChange={(zoom) => change((v) => zoomAt(v, zoom, 0, 0))}
            format={(zoom) => `${zoom.toFixed(1)}×`}
          />
          <Slider
            label="Straighten"
            min={-45}
            max={45}
            step={0.5}
            value={view.tilt}
            onValueChange={(tilt) => change((v) => ({ ...v, tilt }))}
            format={(tilt) => `${tilt}°`}
          />
        </div>
      </div>
      <footer className="flex items-center justify-end gap-2 border-t border-foreground/8 bg-muted/40 px-4 py-3">
        <p role="alert" className="mr-auto text-xs text-red-700 dark:text-red-400">
          {failed}
        </p>
        {onCancel && <SwankButton onClick={onCancel}>Cancel</SwankButton>}
        <SwankButton variant="primary" loading={busy} disabled={!natural} onClick={finish}>
          Use this crop
        </SwankButton>
      </footer>
    </section>
  )
}
