"use client"

import * as React from "react"

import { type CanvasRect } from "@/components/swank/canvas-object"
import { type CanvasView } from "@/components/swank/infinite-canvas"
import { cn } from "@/lib/utils"

export type CanvasRulersProps = {
  view: CanvasView
  /** Shaded on both rulers, with its edges written out. */
  selection?: CanvasRect
  className?: string
}

const thick = 22

/** Round steps that leave enough room for the numbers. */
function stepFor(zoom: number) {
  const least = 64 / zoom
  const power = 10 ** Math.floor(Math.log10(least))
  return [1, 2, 5, 10].map((n) => n * power).find((step) => step >= least)!
}

function Ruler({
  down,
  long,
  offset,
  zoom,
  from,
  size,
}: {
  down?: boolean
  long: number
  offset: number
  zoom: number
  from?: number
  size?: number
}) {
  const step = stepFor(zoom)
  const first = Math.floor(-offset / zoom / step)
  const marks = Array.from({ length: Math.ceil(long / zoom / step) + 2 }, (_, i) => (first + i) * step)
  const place = (at: number) => at * zoom + offset
  const chosen = from !== undefined && size !== undefined
  const text = (at: number, value: number, strong?: boolean) => (
    <text
      key={`${value}${strong}`}
      transform={down ? `translate(9 ${at}) rotate(-90)` : `translate(${at} 9)`}
      textAnchor="middle"
      dominantBaseline="central"
      className={strong ? "fill-blue-600 font-medium dark:fill-blue-400" : "fill-muted-foreground"}
    >
      {Math.round(value)}
    </text>
  )
  return (
    <svg
      className={cn("absolute top-0 left-0 bg-background text-[9px] tabular-nums", down ? "border-r" : "border-b")}
      width={down ? thick : long}
      height={down ? long : thick}
    >
      {marks.flatMap((mark) =>
        Array.from({ length: 10 }, (_, i) => {
          const at = Math.round(place(mark + (step / 10) * i)) + 0.5
          const tall = i === 0 ? 6 : i === 5 ? 5 : 3
          return <path key={`${mark}-${i}`} d={down ? `M${thick} ${at}h${-tall}` : `M${at} ${thick}v${-tall}`} className="stroke-foreground/25" />
        })
      )}
      {marks
        .filter((mark) => place(mark) > thick + 10 && (!chosen || (Math.abs(mark - from) * zoom > 26 && Math.abs(mark - from - size) * zoom > 26)))
        .map((mark) => text(place(mark), mark))}
      {chosen && (
        <>
          <rect
            {...(down ? { x: 0, y: place(from), width: thick, height: size * zoom } : { x: place(from), y: 0, width: size * zoom, height: thick })}
            className="fill-blue-500/15"
          />
          {text(place(from), from, true)}
          {text(place(from + size), from + size, true)}
        </>
      )}
    </svg>
  )
}

export function CanvasRulers({ view, selection, className }: CanvasRulersProps) {
  const box = React.useRef<HTMLDivElement>(null)
  const [size, setSize] = React.useState({ width: 0, height: 0 })
  React.useEffect(() => {
    const observer = new ResizeObserver(() => box.current && setSize({ width: box.current.offsetWidth, height: box.current.offsetHeight }))
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={box} aria-hidden className={cn("pointer-events-none absolute inset-0 z-10 overflow-hidden", className)}>
      <Ruler long={size.width} offset={view.x} zoom={view.zoom} from={selection?.x} size={selection?.width} />
      <Ruler down long={size.height} offset={view.y} zoom={view.zoom} from={selection?.y} size={selection?.height} />
      <span className="absolute top-0 left-0 border-r border-b bg-background" style={{ width: thick, height: thick }} />
    </div>
  )
}
