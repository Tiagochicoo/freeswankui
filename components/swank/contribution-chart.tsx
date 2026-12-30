"use client"

import * as React from "react"

import { ChartTip } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type ContributionChartProps = Omit<React.ComponentProps<"figure">, "title"> & {
  title: string
  /** One number per day, oldest first. */
  values: number[]
  /** The last day shown. */
  end: Date
  view?: "grid" | "bars"
  /** Names one day in the readout, such as "commits". */
  unit?: string
}

const shades = ["bg-foreground/6", "bg-emerald-500/30", "bg-emerald-500/55", "bg-emerald-500/85", "bg-emerald-600 dark:bg-emerald-400"]
const tops = [
  "color-mix(in oklab, var(--foreground) 9%, var(--card))",
  "color-mix(in oklab, var(--color-emerald-500) 38%, var(--card))",
  "color-mix(in oklab, var(--color-emerald-500) 65%, var(--card))",
  "var(--color-emerald-500)",
  "var(--color-emerald-600)",
]

type Day = { value: number; date: Date; level: number; week: number; row: number }

const Grid = React.memo(function Grid({ days }: { days: Day[] }) {
  return days.map((day, i) => (
    <span
      key={i}
      data-day={i}
      className={cn(
        "aspect-square rounded-[3px] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.04)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.04)]",
        shades[day.level]
      )}
      style={{ gridColumn: day.week + 1, gridRow: day.row + 1 }}
    />
  ))
})

const Bars = React.memo(function Bars({ days, max }: { days: Day[]; max: number }) {
  return days.map((day, i) => {
    const x = day.week * 9 + (6 - day.row) * 5 + 2
    const y = day.week * 1.8 + day.row * 4.2 + 44
    const h = day.value ? 2 + (day.value / max) * 38 : 1.2
    return (
      <g key={i} data-day={i} style={{ ["--c" as string]: tops[day.level] }}>
        <path d={`M${x} ${y - h}l7.6 1.52v${h}l-7.6 -1.52z`} fill="color-mix(in oklab, var(--c), black 9%)" />
        <path d={`M${x + 7.6} ${y - h + 1.52}l4.1 -3.44v${h}l-4.1 3.44z`} fill="color-mix(in oklab, var(--c), black 26%)" />
        <path d={`M${x} ${y - h}l4.1 -3.44l7.6 1.52l-4.1 3.44z`} fill="color-mix(in oklab, var(--c), white 14%)" />
      </g>
    )
  })
})

/** Point at a day, or focus the chart and use the arrow keys, to read it. */
export function ContributionChart({ title, values, end, view = "grid", unit, className, ...props }: ContributionChartProps) {
  const scroll = React.useRef<HTMLDivElement>(null)
  const plot = React.useRef<HTMLDivElement>(null)
  const frame = React.useRef<HTMLDivElement>(null)
  const [at, setAt] = React.useState<{ i: number; x: number; y: number; tip: { x: number; y: number } }>()
  const max = Math.max(1, ...values)
  const from = end.getTime()
  const days = React.useMemo(() => {
    const last = new Date(from)
    const first = new Date(last.getFullYear(), last.getMonth(), last.getDate() - values.length + 1)
    return values.map((value, i): Day => {
      const spot = i + first.getDay()
      return {
        value,
        date: new Date(first.getFullYear(), first.getMonth(), first.getDate() + i),
        level: value > 0 ? Math.min(4, Math.ceil((value / max) * 4)) : 0,
        week: Math.floor(spot / 7),
        row: spot % 7,
      }
    })
  }, [values, from, max])
  const weeks = (days.at(-1)?.week ?? 0) + 1
  const total = values.reduce((a, b) => a + b, 0)
  const best = days.reduce<Day | undefined>((top, day) => (day.value > (top?.value ?? 0) ? day : top), undefined)
  const say = (date: Date, long = false) =>
    date.toLocaleDateString("en-US", { month: "short", day: "numeric", ...(long && { weekday: "short", year: "numeric" }) })
  // A month is named at its first full week, when the next name is far enough away.
  const months = days
    .filter((day, i) => day.date.getDate() === 1 && i > 0)
    .map((day) => ({ week: day.week + (day.row ? 1 : 0), name: day.date.toLocaleDateString("en-US", { month: "short" }) }))
  const go = (i: number, follow = false) => {
    const mark = plot.current?.querySelector(`[data-day="${i}"]`)
    if (!mark || !plot.current) return
    if (follow) mark.scrollIntoView({ block: "nearest", inline: "nearest" })
    const own = mark.getBoundingClientRect()
    const inside = (box: DOMRect) => ({ x: ((own.left + own.width / 2 - box.left) / box.width) * 100, y: ((own.top - box.top) / box.height) * 100 })
    // The readout belongs to the frame, because the scrolling box would cut it off.
    setAt({ i, ...inside(plot.current.getBoundingClientRect()), tip: inside(frame.current!.getBoundingClientRect()) })
  }
  // The newest days come first into view when the chart is wider than its box.
  React.useLayoutEffect(() => {
    if (scroll.current) scroll.current.scrollLeft = scroll.current.scrollWidth
  }, [view])
  const day = at && days[at.i]
  return (
    <figure className={cn("w-full text-[13px]", className)} {...props}>
      <figcaption className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4">
        <span>
          <span className="font-semibold tabular-nums">{total.toLocaleString("en-US")}</span> {title}
        </span>
        {best && (
          <span className="text-xs text-muted-foreground tabular-nums">
            Best day: {say(best.date)}, {best.value.toLocaleString("en-US")}
          </span>
        )}
      </figcaption>
      <div
        ref={frame}
        className="relative rounded-sm has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-4 has-focus-visible:ring-offset-card"
      >
        <div ref={scroll} className="overflow-x-auto pb-1 [scrollbar-width:thin]">
          <div
            ref={plot}
            role="group"
            aria-label={`${total.toLocaleString("en-US")} ${title}. Use the arrow keys to read each day.`}
            tabIndex={days.length ? 0 : undefined}
            onPointerOver={(event) => {
              const mark = (event.target as Element).closest("[data-day]")
              if (mark) go(Number(mark.getAttribute("data-day")))
            }}
            onPointerLeave={(event) => event.pointerType === "mouse" && setAt(undefined)}
            onBlur={() => setAt(undefined)}
            onFocus={(event) => event.currentTarget.matches(":focus-visible") && !at && go(days.length - 1, true)}
            onKeyDown={(event) => {
              const step = { ArrowRight: 7, ArrowLeft: -7, ArrowDown: 1, ArrowUp: -1 }[event.key]
              if (event.key === "Escape") setAt(undefined)
              if (!step) return
              event.preventDefault()
              const next = (at?.i ?? days.length - 1) + step
              if (days[next]) go(next, true)
            }}
            className="relative min-w-[680px] outline-none"
          >
            {view === "grid" ? (
              <div className="grid grid-cols-[1.75rem_1fr] gap-y-1.5 text-[11px] text-muted-foreground">
                <span />
                <div aria-hidden className="relative h-4">
                  {months.map(
                    (month, i) =>
                      (months[i + 1]?.week ?? weeks) - month.week > 2 && (
                        <span key={i} className="absolute" style={{ left: `${(month.week / weeks) * 100}%` }}>
                          {month.name}
                        </span>
                      )
                  )}
                </div>
                <div aria-hidden className="grid grid-rows-7 gap-[3px]">
                  {["", "Mon", "", "Wed", "", "Fri", ""].map((name, i) => (
                    <span key={i} className="flex h-0 min-h-full items-center">
                      {name}
                    </span>
                  ))}
                </div>
                <div className="grid grid-rows-7 gap-[3px]" style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}>
                  <Grid days={days} />
                </div>
              </div>
            ) : (
              <svg aria-hidden viewBox={`0 0 ${weeks * 9 + 40} ${weeks * 1.8 + 72}`} className="block w-full overflow-visible">
                <Bars days={days} max={max} />
              </svg>
            )}
            {at && (
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute",
                  view === "grid"
                    ? "size-[11px] -translate-x-1/2 rounded-[3px] outline-[1.5px] outline-foreground"
                    : "size-1.5 -translate-1/2 rounded-full bg-foreground ring-2 ring-card"
                )}
                style={{ left: `${at.x}%`, top: `${at.y}%` }}
              />
            )}
          </div>
        </div>
        {at && day && (
          <ChartTip
            x={at.tip.x}
            y={at.tip.y}
            title={`${day.value.toLocaleString("en-US")}${unit ? ` ${unit}` : ""}`}
            rows={[{ label: say(day.date, true), value: "" }]}
          />
        )}
      </div>
      <span aria-live="polite" className="sr-only">
        {day && `${say(day.date, true)}: ${day.value} ${unit ?? ""}`}
      </span>
      <div aria-hidden className="mt-2 flex items-center justify-end gap-1 text-[11px] text-muted-foreground">
        <span className="mr-0.5">Less</span>
        {shades.map((shade) => (
          <span key={shade} className={cn("size-2.5 rounded-[3px]", shade)} />
        ))}
        <span className="ml-0.5">More</span>
      </div>
    </figure>
  )
}
