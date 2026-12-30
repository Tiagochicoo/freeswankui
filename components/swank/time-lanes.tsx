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
  /** Width of the label column. */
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
  labelWidth = 132,
  laneHeight = 40,
  className,
}: TimeLanesProps) {
  const at = (value: number) => ((value - start) / (end - start)) * 100
  const marks = ticks ?? Array.from({ length: 6 }, (_, i) => start + ((end - start) * i) / 5)
  const spots = new Map(lanes.flatMap((lane, row) => lane.bars.map((bar) => [bar.id, { bar, row }] as const)))
  return (
    <div role="group" aria-label={label} className={cn("w-full text-xs", className)}>
      <div aria-hidden className="relative mb-1 h-5 text-[11px] text-muted-foreground tabular-nums" style={{ marginLeft: labelWidth }}>
        {marks.map((mark, i) => (
          <span
            key={mark}
            className={cn("absolute whitespace-nowrap", i === 0 ? "" : at(mark) > 97 ? "-translate-x-full" : "-translate-x-1/2")}
            style={{ left: `${at(mark)}%` }}
          >
            {formatTick(mark)}
          </span>
        ))}
      </div>
      <div className="relative">
        <div aria-hidden className="absolute inset-y-0 right-0" style={{ left: labelWidth }}>
          {marks.map((mark) => (
            <span key={mark} className="absolute inset-y-0 w-px bg-border/60" style={{ left: `${at(mark)}%` }} />
          ))}
          {now !== undefined && (
            <span className="absolute inset-y-0 z-20 w-px bg-red-500" style={{ left: `${at(now)}%` }}>
              <span className="absolute -top-1 -left-[2.500px] size-1.5 rounded-full bg-red-500" />
            </span>
          )}
          <svg
            viewBox={`0 0 100 ${lanes.length * laneHeight}`}
            preserveAspectRatio="none"
            fill="none"
            className="absolute inset-0 z-10 size-full overflow-visible"
          >
            {links.map(([from, to]) => {
              const [a, b] = [spots.get(from), spots.get(to)]
              if (!a || !b) return null
              const [x1, y1, x2, y2] = [at(a.bar.end), (a.row + 0.5) * laneHeight, at(b.bar.start), (b.row + 0.5) * laneHeight]
              return (
                <path
                  key={from + to}
                  d={`M${x1} ${y1} C${x1 + 2} ${y1} ${x2 - 2} ${y2} ${x2} ${y2}`}
                  vectorEffect="non-scaling-stroke"
                  strokeWidth="1.5"
                  className="stroke-foreground/35"
                />
              )
            })}
          </svg>
        </div>
        <ul>
          {lanes.map((lane) => (
            <li key={lane.id} className="flex items-center border-t border-border/60" style={{ height: laneHeight }}>
              <div className="min-w-0 shrink-0 pr-3" style={{ width: labelWidth }}>
                <div className="flex items-center gap-1.5 truncate font-medium">{lane.label}</div>
                {lane.detail && <div className="truncate text-[11px] text-muted-foreground">{lane.detail}</div>}
              </div>
              <div className="relative h-full min-w-0 flex-1">
                {lane.bars.map((bar) => {
                  const Bar = onSelect ? "button" : "div"
                  const tone = tones[bar.tone ?? "blue"]
                  return (
                    <Bar
                      key={bar.id}
                      {...(onSelect ? { type: "button" as const, onClick: () => onSelect(bar.id), "aria-pressed": selected === bar.id } : {})}
                      title={bar.title ?? (typeof bar.label === "string" ? bar.label : undefined)}
                      className={cn(
                        "absolute inset-y-2 flex min-w-1.5 items-center overflow-hidden rounded-md px-1.5 text-left font-medium whitespace-nowrap transition-[left,width,box-shadow] duration-300 outline-none focus-visible:z-30 focus-visible:ring-2 focus-visible:ring-ring",
                        bar.ghost ? "border border-dashed border-foreground/30 text-muted-foreground" : tone.soft,
                        bar.live &&
                          "bg-[repeating-linear-gradient(-45deg,transparent_0_6px,color-mix(in_oklab,currentColor_10%,transparent)_6px_12px)]",
                        selected === bar.id && "z-20 ring-2 ring-current/50"
                      )}
                      style={{ left: `${at(bar.start)}%`, width: `${at(bar.end) - at(bar.start)}%` }}
                    >
                      {bar.progress !== undefined && (
                        <span
                          aria-hidden
                          className={cn("absolute inset-y-0 left-0 opacity-25", tone.solid)}
                          style={{ width: `${bar.progress * 100}%` }}
                        />
                      )}
                      <span className="relative truncate">{bar.label}</span>
                    </Bar>
                  )
                })}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
