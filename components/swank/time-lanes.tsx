"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type LaneBar = {
  id: string
  start: number
  end: number
  label?: React.ReactNode
  tone?: Tone
  /** Drawn as a dashed outline. */ ghost?: boolean
  /** Stripes that show work still going. */ live?: boolean
  /** 0 to 1, fills part of the bar. */ progress?: number
  title?: string
}
export type Lane = { id: string; label: React.ReactNode; detail?: React.ReactNode; bars: LaneBar[] }

/** The live width of an element in pixels, 0 until it is measured. */
export function useWidth<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)
  const [width, setWidth] = React.useState(0)
  React.useLayoutEffect(() => {
    const read = () => setWidth(ref.current?.clientWidth ?? 0)
    read()
    const observer = new ResizeObserver(read)
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])
  return [ref, width] as const
}

/** About how wide a short label is at 12px. */
export const labelSize = (label: React.ReactNode) => (typeof label === "string" ? label.length * 6.8 + 18 : 0)

export type TimeLanesProps = {
  label: string
  lanes: Lane[]
  start: number
  end: number
  /** Draws a line at this time. */
  now?: number
  ticks?: number[]
  formatTick?: (value: number) => string
  /** Pairs of bar ids to join with a curve. */
  links?: [string, string][]
  selected?: string
  onSelect?: (id: string) => void
  /** Width of the label column. In a narrow space the labels move above their lanes. */
  labelWidth?: number
  laneHeight?: number
  className?: string
}

export function TimeLanes({
  label,
  lanes,
  start,
  end,
  now,
  ticks,
  formatTick = String,
  links = [],
  selected,
  onSelect,
  labelWidth: labelColumn = 132,
  laneHeight: laneRow = 40,
  className,
}: TimeLanesProps) {
  const [box, room] = useWidth<HTMLDivElement>()
  const stacked = room > 0 && room < 400
  // Stacked lanes give the label its own line over the bars.
  const [labelWidth, labelRow] = stacked ? [0, 25] : [labelColumn, 0]
  const width = room && room - labelWidth
  const laneHeight = labelRow + (stacked ? 34 : laneRow)
  const middle = (row: number) => row * laneHeight + (stacked ? labelRow + 13 : laneHeight / 2)
  const at = (value: number) => ((value - start) / (end - start)) * 100
  const px = (value: number) => ((value - start) / (end - start)) * width
  const marks = ticks ?? Array.from({ length: 6 }, (_, i) => start + ((end - start) * i) / 5)
  const showNow = now !== undefined && now >= start && now <= end
  const spots = new Map(lanes.flatMap((lane, row) => lane.bars.map((bar) => [bar.id, { bar, row }] as const)))
  /** A label goes inside its bar if it fits, else into the free space beside it, else it is left to the title. */
  const place = (lane: Lane, bar: LaneBar) => {
    const need = labelSize(bar.label)
    const [left, right] = [Math.max(0, px(bar.start)), px(bar.end)]
    if (!width || right - left >= need) return "in"
    const stops = lane.bars.filter((other) => other !== bar).flatMap((other) => [px(other.start), px(other.end)])
    const after = Math.min(width, ...stops.filter((stop) => stop >= right - 1))
    const before = Math.max(0, ...stops.filter((stop) => stop <= left + 1))
    const line = showNow ? px(now) : -1
    const clear = (from: number, to: number) => line < from || line > to
    if (after - right >= need && !links.some(([from]) => from === bar.id) && clear(right + 2, right + need)) return "after"
    if (left - before >= need && !links.some(([, to]) => to === bar.id) && clear(left - need, left - 2)) return "before"
    return "none"
  }
  return (
    <div ref={box} role="group" aria-label={label} className={cn("w-full text-xs", className)}>
      <div aria-hidden className="relative mb-2 h-5 text-[11px] text-muted-foreground tabular-nums" style={{ marginLeft: labelWidth }}>
        {marks.map((mark, i) => {
          const near = showNow && width > 0 && Math.abs(px(mark) - (at(mark) > 97 ? 16 : at(mark) < 3 ? -16 : 0) - px(now)) < 40
          return (
            <span
              key={mark}
              className={cn(
                "absolute top-0.5 whitespace-nowrap transition-opacity duration-200",
                at(mark) < 3 ? "" : at(mark) > 97 ? "-translate-x-full" : "-translate-x-1/2",
                near && "opacity-0",
                marks.length > 4 && i % 2 === 1 && stacked && "hidden"
              )}
              style={{ left: `${at(mark)}%` }}
            >
              {formatTick(mark)}
            </span>
          )
        })}
        {showNow && (
          <span
            className="absolute top-0 z-20 -translate-x-1/2 rounded-md bg-red-600 px-1.5 py-0.5 font-medium whitespace-nowrap text-white"
            style={{ left: `clamp(18px, ${at(now)}%, calc(100% - 18px))` }}
          >
            {formatTick(now)}
          </span>
        )}
      </div>
      <div className="relative">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0" style={{ left: labelWidth }}>
          {marks.map((mark) => (
            <span key={mark} className="absolute inset-y-0 w-px bg-border/60" style={{ left: `${at(mark)}%` }} />
          ))}
          {showNow && (
            <span
              className="absolute -top-1.5 bottom-0 z-20 -ml-px w-0.5 rounded-full bg-red-600/80 dark:bg-red-500/80"
              style={{ left: `${at(now)}%` }}
            />
          )}
          {width > 0 && (
            <svg fill="none" className="absolute inset-0 z-10 size-full overflow-visible text-foreground/45">
              {links.map(([from, to]) => {
                const [a, b] = [spots.get(from), spots.get(to)]
                if (!a || !b) return null
                const [x1, y1, x2, y2] = [px(a.bar.end), middle(a.row), px(b.bar.start), middle(b.row)]
                const bend = Math.max(12, Math.min(28, Math.abs(x2 - x1) / 2))
                return (
                  <g key={from + to} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={`M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2 - 1} ${y2}`} />
                    <path d={`M${x2 - 5} ${y2 - 3.5}L${x2 - 1} ${y2}L${x2 - 5} ${y2 + 3.5}`} />
                  </g>
                )
              })}
            </svg>
          )}
        </div>
        <ul>
          {lanes.map((lane) => (
            <li key={lane.id} className={cn("border-t border-border/60", !stacked && "flex items-center")} style={{ height: laneHeight }}>
              <div
                className={stacked ? "flex items-center justify-between gap-3" : "min-w-0 shrink-0 pr-3"}
                style={stacked ? { height: labelRow } : { width: labelWidth }}
              >
                <div className={cn("flex items-center gap-1.5 truncate font-medium", stacked && "relative z-20 bg-card pr-1.5")}>{lane.label}</div>
                {lane.detail && <div className="truncate text-[11px] text-muted-foreground">{lane.detail}</div>}
              </div>
              <div className={cn("relative min-w-0", !stacked && "h-full flex-1")} style={stacked ? { height: 26 } : undefined}>
                {lane.bars.map((bar) => {
                  const Bar = onSelect ? "button" : "div"
                  const tone = tones[bar.tone ?? "blue"]
                  const spot = place(lane, bar)
                  // A bar that began before the first tick starts at the edge.
                  const left = Math.max(0, at(bar.start))
                  return (
                    <React.Fragment key={bar.id}>
                      <Bar
                        {...(onSelect ? { type: "button" as const, onClick: () => onSelect(bar.id), "aria-pressed": selected === bar.id } : {})}
                        title={bar.title ?? (typeof bar.label === "string" ? bar.label : undefined)}
                        aria-label={spot === "in" || typeof bar.label !== "string" ? undefined : bar.label}
                        className={cn(
                          "absolute min-w-1.5 overflow-hidden rounded-md bg-card text-left font-medium whitespace-nowrap transition-[left,width,box-shadow] duration-300 outline-none focus-visible:z-30 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                          stacked ? "inset-y-0" : "inset-y-[18%]",
                          onSelect && "hover:brightness-[.97] dark:hover:brightness-115",
                          selected === bar.id && "z-20 ring-2 ring-foreground/50"
                        )}
                        style={{ left: `${left}%`, width: `${Math.min(100, at(bar.end)) - left}%` }}
                      >
                        <span
                          className={cn(
                            "absolute inset-0 flex items-center rounded-md px-[7px]",
                            tone.soft,
                            bar.ghost ? "border border-dashed border-current/50" : "inset-ring inset-ring-current/15",
                            bar.live &&
                              "bg-[repeating-linear-gradient(-45deg,transparent_0_6px,color-mix(in_oklab,currentColor_10%,transparent)_6px_12px)] bg-[length:17px_17px] motion-safe:animate-[swank-lane_1.2s_linear_infinite]"
                          )}
                        >
                          {bar.progress !== undefined && (
                            <span
                              aria-hidden
                              className={cn("absolute inset-y-0 left-0 opacity-25", tone.solid)}
                              style={{ width: `${bar.progress * 100}%` }}
                            />
                          )}
                          {spot === "in" && <span className="relative truncate">{bar.label}</span>}
                        </span>
                      </Bar>
                      {(spot === "after" || spot === "before") && (
                        <span
                          aria-hidden
                          className={cn("pointer-events-none absolute inset-y-0 flex items-center px-1.5 font-medium whitespace-nowrap", tone.text)}
                          style={spot === "after" ? { left: `${at(bar.end)}%` } : { right: `${100 - left}%` }}
                        >
                          {bar.label}
                        </span>
                      )}
                    </React.Fragment>
                  )
                })}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <style href="swank-lane" precedence="default">{`@keyframes swank-lane { to { background-position: 17px 0 } }`}</style>
    </div>
  )
}
