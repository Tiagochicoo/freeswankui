"use client"

import * as React from "react"

import { type CanvasRect } from "@/components/swank/canvas-object"
import { type CanvasView } from "@/components/swank/infinite-canvas"
import { cn } from "@/lib/utils"

export type CanvasRulersProps = {
  view: CanvasView
  /** Shaded on both rulers, with its edges written out. */
  selection?: CanvasRect
  /** Written in the corner, such as "mm". */
  unit?: string
  /** Marks where the pointer is on both rulers. */
  pointer?: boolean
  className?: string
}

const thick = 24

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
  line,
}: {
  down?: boolean
  long: number
  offset: number
  zoom: number
  from?: number
  size?: number
  line: React.Ref<SVGPathElement>
}) {
  const step = stepFor(zoom)
  const first = Math.floor(-offset / zoom / step)
  const marks = Array.from({ length: Math.ceil(long / zoom / step) + 2 }, (_, i) => (first + i) * step)
  const place = (at: number) => at * zoom + offset
  const chosen = from !== undefined && size !== undefined
  const near = (mark: number, edge: number) => Math.abs(mark - edge) * zoom < 30
  // The two edges share one number when there is no room for both.
  const both = chosen && size * zoom > 34
  const text = (at: number, value: number, strong?: boolean) => (
    <text
      key={`${value}${strong}`}
      transform={down ? `translate(9.5 ${at}) rotate(-90)` : `translate(${at} 9.5)`}
      textAnchor="middle"
      dominantBaseline="central"
      className={strong ? "fill-brand-700 font-semibold dark:fill-brand-300" : "fill-muted-foreground"}
    >
      {Math.round(value)}
    </text>
  )
  const ticks = [0, 1, 2].map((kind) =>
    marks
      .flatMap((mark) =>
        Array.from({ length: 10 }, (_, i) => {
          if ((i === 0 ? 0 : i === 5 ? 1 : 2) !== kind) return ""
          const at = Math.round(place(mark + (step / 10) * i)) + 0.5
          const tall = [7, 5, 3][kind]
          return down ? `M${thick} ${at}h${-tall}` : `M${at} ${thick}v${-tall}`
        })
      )
      .join("")
  )
  return (
    <svg
      className={cn(
        "absolute top-0 left-0 bg-background/90 text-[9.5px] tabular-nums backdrop-blur-md",
        down ? "border-r border-border" : "border-b border-border"
      )}
      width={down ? thick : long}
      height={down ? long : thick}
    >
      {chosen && (
        <>
          <rect
            {...(down ? { x: 0, y: place(from), width: thick, height: size * zoom } : { x: place(from), y: 0, width: size * zoom, height: thick })}
            className="fill-brand-500/14"
          />
          <path
            d={[place(from), place(from + size)].map((at) => (down ? `M0 ${at}H${thick}` : `M${at} 0V${thick}`)).join("")}
            className="stroke-brand-500"
          />
        </>
      )}
      {ticks.map((d, kind) => (
        <path key={kind} d={d} className={["stroke-foreground/45", "stroke-foreground/30", "stroke-foreground/18"][kind]} />
      ))}
      {marks
        .filter((mark) => place(mark) > thick + 10 && (!chosen || (!near(mark, from) && !near(mark, from + size))))
        .map((mark) => text(place(mark), mark))}
      {chosen &&
        (both ? [from, from + size] : [from + size]).map((edge) => (
          <React.Fragment key={edge}>
            <rect
              {...(down ? { x: 3, y: place(edge) - 13, width: 13, height: 26 } : { x: place(edge) - 13, y: 3, width: 26, height: 13 })}
              rx="4"
              className="fill-background"
            />
            {text(place(edge), edge, true)}
          </React.Fragment>
        ))}
      <path ref={line} className="stroke-rose-500 opacity-0" />
    </svg>
  )
}

export function CanvasRulers({ view, selection, unit, pointer = true, className }: CanvasRulersProps) {
  const box = React.useRef<HTMLDivElement>(null)
  const across = React.useRef<SVGPathElement>(null)
  const down = React.useRef<SVGPathElement>(null)
  const [size, setSize] = React.useState({ width: 0, height: 0 })
  React.useEffect(() => {
    const observer = new ResizeObserver(() => box.current && setSize({ width: box.current.offsetWidth, height: box.current.offsetHeight }))
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])
  // The layer lets the pointer through, so the element around it reports the moves.
  React.useEffect(() => {
    const parent = box.current?.parentElement
    if (!parent || !pointer) return
    const show = (on: boolean) => [across, down].forEach((ref) => ref.current?.style.setProperty("opacity", on ? "1" : "0"))
    const move = (event: PointerEvent) => {
      const area = box.current!.getBoundingClientRect()
      const scale = area.width / box.current!.offsetWidth || 1
      across.current?.setAttribute("d", `M${(event.clientX - area.left) / scale} 0v${thick}`)
      down.current?.setAttribute("d", `M0 ${(event.clientY - area.top) / scale}h${thick}`)
      show(true)
    }
    const leave = () => show(false)
    parent.addEventListener("pointermove", move)
    parent.addEventListener("pointerleave", leave)
    return () => {
      parent.removeEventListener("pointermove", move)
      parent.removeEventListener("pointerleave", leave)
    }
  }, [pointer])
  return (
    <div ref={box} aria-hidden className={cn("pointer-events-none absolute inset-0 z-10 overflow-hidden", className)}>
      <Ruler line={across} long={size.width} offset={view.x} zoom={view.zoom} from={selection?.x} size={selection?.width} />
      <Ruler line={down} down long={size.height} offset={view.y} zoom={view.zoom} from={selection?.y} size={selection?.height} />
      <span
        className="absolute top-0 left-0 flex items-center justify-center border-r border-b border-border bg-background text-[9.5px] text-muted-foreground"
        style={{ width: thick, height: thick }}
      >
        {unit}
      </span>
    </div>
  )
}
