"use client"

import * as React from "react"
import { ChevronsRight, ZoomIn, ZoomOut } from "lucide-react"

import { IconButton } from "@/components/swank/icon-button"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type Candle = {
  /** The day or moment, as text such as "2027-03-14". */
  time: string
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export type CandleChartProps = {
  /** Oldest first. */
  candles: Candle[]
  /** What the chart shows, for screen readers. */
  label: string
  /** How many candles are in view at first. */
  visible?: number
  /** Length of the average line, in candles. 0 hides it. */
  average?: number
  /** Marks prices with a dashed line, such as what you paid. */
  marks?: { price: number; label: string }[]
  /** In pixels, volume and dates included. */
  height?: number
  /** Turns a price into text, such as adding a currency. */
  formatPrice?: (price: number) => string
  /** Turns the time of a candle into text. */
  formatTime?: (time: string) => string
  className?: string
}

/** Steps that are easy to read, such as 0.5, 2 or 10. */
function niceStep(range: number, count: number) {
  const rough = range / count
  const power = 10 ** Math.floor(Math.log10(rough))
  return ([1, 2, 5, 10].find((one) => one * power >= rough) ?? 10) * power
}

export function CandleChart({
  candles,
  label,
  visible = 60,
  average = 20,
  marks = [],
  height = 320,
  formatPrice = (price) => price.toFixed(2),
  formatTime = (time) => new Date(`${time}T00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
  className,
}: CandleChartProps) {
  const [box, width] = useWidth<HTMLDivElement>()
  const [view, setView] = React.useState(() => ({ end: candles.length, count: Math.min(visible, candles.length) }))
  const [at, setAt] = React.useState<number>()
  const [pointer, setPointer] = React.useState<number>()
  const touches = React.useRef(new Map<number, number>())
  const side = 56
  const room = Math.max(0, width - side)
  const count = Math.min(view.count, candles.length)
  const end = Math.min(candles.length, Math.max(count, view.end))
  const start = end - count
  const shown = candles.slice(start, end)
  const slot = room / count
  const [chart, bars] = [height - 78, 40]
  const top = Math.max(...shown.map((one) => one.high))
  const bottom = Math.min(...shown.map((one) => one.low))
  const pad = (top - bottom) * 0.08 || 1
  const y = (price: number) => ((top + pad - price) / (top - bottom + pad * 2)) * chart
  const priceAt = (place: number) => top + pad - (place / chart) * (top - bottom + pad * 2)
  const busiest = Math.max(...shown.map((one) => one.volume))
  const step = niceStep(top - bottom, 4)
  const levels = Array.from({ length: 8 }, (_, i) => Math.ceil((bottom - pad) / step) * step + i * step).filter((level) => level < top + pad)
  const mean = React.useMemo(
    () =>
      candles.map((_, i) => {
        if (!average || i < average - 1) return undefined
        return candles.slice(i - average + 1, i + 1).reduce((sum, one) => sum + one.close, 0) / average
      }),
    [candles, average]
  )
  const zoom = React.useCallback(
    (by: number) =>
      setView((old) => {
        const next = Math.round(Math.min(candles.length, Math.max(12, old.count * by)))
        return { count: next, end: Math.min(candles.length, Math.max(next, old.end - Math.round((old.count - next) / 4))) }
      }),
    [candles.length]
  )
  React.useEffect(() => {
    const node = box.current!
    // Pinching a trackpad arrives as a wheel with ctrl. A plain wheel still scrolls the page.
    const wheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return
      event.preventDefault()
      zoom(event.deltaY > 0 ? 1.08 : 0.93)
    }
    node.addEventListener("wheel", wheel, { passive: false })
    return () => node.removeEventListener("wheel", wheel)
  }, [box, zoom])
  const place = Math.min(candles.length - 1, at ?? candles.length - 1)
  const candle = candles[place]
  const before = candles[place - 1]
  const change = before ? (candle.close / before.close - 1) * 100 : 0
  const up = candle.close >= candle.open
  const line = shown
    .map((_, i) => mean[start + i])
    .map((price, i) =>
      price === undefined
        ? ""
        : `${shown[i - 1] && mean[start + i - 1] !== undefined ? "L" : "M"}${((i + 0.5) * slot).toFixed(1)} ${y(price).toFixed(1)}`
    )
    .join(" ")
  const every = Math.max(1, Math.ceil(74 / slot))
  const drag = (event: React.PointerEvent<HTMLDivElement>) => {
    const area = event.currentTarget.getBoundingClientRect()
    const old = touches.current.get(event.pointerId)
    if (old !== undefined) {
      const others = [...touches.current].filter(([id]) => id !== event.pointerId)
      if (others.length) {
        const gap = Math.abs(event.clientX - others[0][1])
        const was = Math.abs(old - others[0][1])
        if (gap > 10 && was > 10) zoom(was / gap)
        touches.current.set(event.pointerId, event.clientX)
        return
      }
      const by = Math.round((old - event.clientX) / slot)
      if (by) {
        setView({ count, end: Math.min(candles.length, Math.max(count, end + by)) })
        touches.current.set(event.pointerId, event.clientX)
      }
    }
    const x = event.clientX - area.left
    setAt(x <= room ? Math.max(start, Math.min(end - 1, start + Math.floor(x / slot))) : undefined)
    const down = event.clientY - area.top
    setPointer(down < chart ? down : undefined)
  }
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <dl className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-xs tabular-nums">
          <dt className="sr-only">Day</dt>
          <dd className="font-medium">{formatTime(candle.time)}</dd>
          {(["open", "high", "low", "close"] as const).map((part) => (
            <div key={part} className="flex gap-1">
              <dt className="text-muted-foreground capitalize">{part}</dt>
              <dd className={cn("font-medium", up ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400")}>
                {formatPrice(candle[part])}
              </dd>
            </div>
          ))}
          <dt className="sr-only">Change</dt>
          <dd className={cn("font-medium", change >= 0 ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400")}>
            {change >= 0 ? "+" : ""}
            {change.toFixed(2)}%
          </dd>
        </dl>
        <div className="flex">
          <IconButton small label="Zoom out" disabled={count >= candles.length} onClick={() => zoom(1.4)}>
            <ZoomOut />
          </IconButton>
          <IconButton small label="Zoom in" disabled={count <= 12} onClick={() => zoom(0.7)}>
            <ZoomIn />
          </IconButton>
          <IconButton small label="Go to the latest" disabled={end === candles.length} onClick={() => setView({ count, end: candles.length })}>
            <ChevronsRight />
          </IconButton>
        </div>
      </div>
      <div
        ref={box}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={candles.length - 1}
        aria-valuenow={place}
        aria-valuetext={`${formatTime(candle.time)}, open ${formatPrice(candle.open)}, close ${formatPrice(candle.close)}, high ${formatPrice(candle.high)}, low ${formatPrice(candle.low)}`}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          touches.current.set(event.pointerId, event.clientX)
          drag(event)
        }}
        onPointerMove={drag}
        onPointerUp={(event) => touches.current.delete(event.pointerId)}
        onPointerCancel={(event) => touches.current.delete(event.pointerId)}
        onPointerLeave={() => {
          setAt(undefined)
          setPointer(undefined)
        }}
        onKeyDown={(event) => {
          if (event.key === "+" || event.key === "=") return zoom(0.7)
          if (event.key === "-") return zoom(1.4)
          const next = { ArrowLeft: place - 1, ArrowRight: place + 1, Home: 0, End: candles.length - 1 }[event.key]
          if (next === undefined) return
          event.preventDefault()
          const to = Math.max(0, Math.min(candles.length - 1, next))
          setAt(to)
          if (to < start) setView({ count, end: to + count })
          if (to >= end) setView({ count, end: to + 1 })
        }}
        onBlur={() => setAt(undefined)}
        className="relative cursor-crosshair touch-pan-y rounded-md outline-none select-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <svg width={width} height={height} aria-hidden className="block overflow-hidden text-[11px]">
          {levels.map((level) => (
            <g key={level}>
              <line x2={room} y1={y(level)} y2={y(level)} className="stroke-border/70" />
              {(end < candles.length || Math.abs(y(level) - y(candles.at(-1)!.close)) > 17) && (
                <text x={room + 8} y={y(level) + 4} className="fill-muted-foreground tabular-nums">
                  {formatPrice(level)}
                </text>
              )}
            </g>
          ))}
          {room > 0 &&
            shown.map((one, i) => {
              const good = one.close >= one.open
              const x = (i + 0.5) * slot
              const body = Math.max(1, Math.min(14, slot * 0.68))
              const tall = (one.volume / busiest) * bars
              return (
                <g
                  key={one.time}
                  className={
                    good
                      ? "fill-emerald-600 stroke-emerald-600 dark:fill-emerald-500 dark:stroke-emerald-500"
                      : "fill-red-600 stroke-red-600 dark:fill-red-500 dark:stroke-red-500"
                  }
                >
                  <line x1={x} x2={x} y1={y(one.high)} y2={y(one.low)} strokeWidth={1.2} />
                  <rect
                    x={x - body / 2}
                    y={Math.min(y(one.open), y(one.close))}
                    width={body}
                    height={Math.max(1.2, Math.abs(y(one.open) - y(one.close)))}
                    rx={Math.min(1.5, body / 4)}
                    stroke="none"
                  />
                  <rect
                    x={x - body / 2}
                    y={height - 22 - tall}
                    width={body}
                    height={tall}
                    rx={Math.min(1.5, body / 4)}
                    stroke="none"
                    opacity={0.35}
                  />
                </g>
              )
            })}
          {average > 0 && <path d={line} fill="none" strokeWidth={1.75} strokeLinejoin="round" className="stroke-brand-500" />}
          {marks.map((mark) => {
            const place = y(mark.price)
            if (place < 0 || place > chart) return null
            return (
              <g key={mark.label}>
                <line x2={room} y1={place} y2={place} strokeDasharray="5 4" className="stroke-violet-500" />
                <text x={6} y={place - 5} strokeWidth={4} paintOrder="stroke" strokeLinejoin="round" className="fill-violet-700 stroke-card font-medium dark:fill-violet-300">
                  {mark.label}
                </text>
              </g>
            )
          })}
          {shown.map((one, i) => {
            const x = (i + 0.5) * slot
            if ((start + i) % every || x < 24 || x > room - 24) return null
            return (
              <text key={one.time} x={x} y={height - 6} textAnchor="middle" className="fill-muted-foreground tabular-nums">
                {formatTime(one.time)}
              </text>
            )
          })}
          {end === candles.length && (
            <g>
              <rect x={room + 2} y={y(candles.at(-1)!.close) - 10} width={side - 2} height={20} rx={5} className="fill-foreground" />
              <text x={room + 8} y={y(candles.at(-1)!.close) + 4} className="fill-background font-semibold tabular-nums">
                {formatPrice(candles.at(-1)!.close)}
              </text>
            </g>
          )}
          {at !== undefined && at >= start && at < end && (
            <line
              x1={(at - start + 0.5) * slot}
              x2={(at - start + 0.5) * slot}
              y2={height - 22}
              strokeDasharray="3 3"
              className="stroke-foreground/45"
            />
          )}
          {pointer !== undefined && (
            <g>
              <line x2={room} y1={pointer} y2={pointer} strokeDasharray="3 3" className="stroke-foreground/45" />
              <rect x={room + 2} y={pointer - 10} width={side - 2} height={20} rx={5} className="fill-muted stroke-border" />
              <text x={room + 8} y={pointer + 4} className="fill-foreground font-medium tabular-nums">
                {formatPrice(priceAt(pointer))}
              </text>
            </g>
          )}
        </svg>
      </div>
    </div>
  )
}
