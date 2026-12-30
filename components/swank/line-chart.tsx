"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/** In an order that keeps neighbors apart, also for people who are color-blind. A theme can change them with `--series-2` to `--series-5`. */
export const seriesColors = [
  "var(--brand-500)",
  "var(--series-2, var(--color-teal-500))",
  "var(--series-3, var(--color-violet-500))",
  "var(--series-4, var(--color-amber-500))",
  "var(--series-5, var(--color-rose-500))",
]

export type Series = { label: string; values: number[]; /** Any CSS color. */ color?: string; dashed?: boolean }

export type LineChartProps = Omit<React.ComponentProps<"figure">, "title"> & {
  title: string
  /** One label per point. */
  labels: string[]
  series: Series[]
  /** Fills the space under solid lines. */
  area?: boolean
  curve?: "smooth" | "straight" | "step"
  format?: (value: number) => string
  /** For the scale, when it needs a shorter format than the readout. */
  formatTick?: (value: number) => string
  /** Hides the scale and grid. */
  bare?: boolean
  legend?: boolean
  /** Starts the scale near the lowest value instead of at 0, for things like a share price. */
  fit?: boolean
  /** Height of the plot in pixels, with its labels. */
  height?: number
  /** Shown when there is nothing to draw. */
  empty?: React.ReactNode
}

export function niceCeil(value: number) {
  const power = 10 ** Math.floor(Math.log10(value || 1))
  return ([1, 1.5, 2, 3, 4, 5, 6, 8, 10].find((n) => n * power >= value) ?? 10) * power
}

/** Round scale values from low to high. They take in 0 unless `fit` is on, and go below it when the data does. */
export function niceScale(values: number[], steps = 4, fit = false) {
  const real = values.filter(Number.isFinite)
  let low = Math.min(...real)
  let high = Math.max(...real)
  if (!fit || !real.length || low === high) [low, high] = [Math.min(0, ...real), Math.max(0, ...real)]
  if (low === high) return [0, 1]
  const rough = (high - low) / steps
  const power = 10 ** Math.floor(Math.log10(rough))
  let step = ((power >= 10 ? [1, 2, 2.5, 5, 10] : [1, 2, 5, 10]).find((n) => n * power >= rough * 0.999) ?? 10) * power
  if (real.every(Number.isInteger)) step = Math.max(1, step)
  const first = Math.floor(low / step + 1e-9)
  const last = Math.ceil(high / step - 1e-9)
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toPrecision(12)))
}

export const fullNumber = (value: number) => value.toLocaleString("en-US")
/** 12,500 turns into 12.5K. */
export const shortNumber = (value: number) =>
  Math.abs(value) < 10_000 ? fullNumber(value) : value.toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 1 })

/** An SVG path through points in a 0 to 100 box. Smooth lines never swing past a value. */
export function linePath(points: [number, number][], curve: LineChartProps["curve"] = "smooth") {
  if (curve !== "smooth") return points.map(([x, y], i) => (i === 0 ? `M${x} ${y}` : curve === "step" ? `H${x} V${y}` : `L${x} ${y}`)).join(" ")
  const slopes = points.slice(1).map(([x, y], i) => (y - points[i][1]) / (x - points[i][0] || 1))
  const bends = points.map((_, i) => {
    const [before, after] = [slopes[i - 1], slopes[i]]
    if (before === undefined || after === undefined) return before ?? after ?? 0
    return before * after <= 0 ? 0 : (2 * before * after) / (before + after)
  })
  return points
    .map(([x, y], i) => {
      if (i === 0) return `M${x} ${y}`
      const [px, py] = points[i - 1]
      const third = (x - px) / 3
      return `C${px + third} ${py + bends[i - 1] * third} ${x - third} ${y - bends[i] * third} ${x} ${y}`
    })
    .join(" ")
}

/** Which item of a chart is being read, by pointer, touch or arrow keys. Spread `plot` on the drawing. */
export function useReadout(count: number, spread: "bands" | "points" = "bands") {
  const [at, setAt] = React.useState<number | null>(null)
  const go = (i: number) => setAt(count ? Math.max(0, Math.min(count - 1, i)) : null)
  const point = (event: React.PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const part = (event.clientX - box.left) / box.width
    go(spread === "bands" ? Math.floor(part * count) : Math.round(part * (count - 1)))
  }
  const plot = {
    tabIndex: count ? 0 : undefined,
    onPointerDown: point,
    onPointerMove: point,
    onPointerLeave: (event: React.PointerEvent) => event.pointerType === "mouse" && setAt(null),
    onFocus: (event: React.FocusEvent) => event.currentTarget.matches(":focus-visible") && at === null && go(count - 1),
    onBlur: () => setAt(null),
    onKeyDown: (event: React.KeyboardEvent) => {
      const from = at ?? count - 1
      const to = { ArrowRight: from + 1, ArrowUp: from + 1, ArrowLeft: from - 1, ArrowDown: from - 1, Home: 0, End: count - 1 }[event.key]
      if (event.key === "Escape") setAt(null)
      if (to === undefined) return
      event.preventDefault()
      go(to)
    },
  }
  return { at: at !== null && at < count ? at : null, setAt, plot }
}

/** The width of an element, kept up to date. */
export function useWidth<T extends Element>() {
  const ref = React.useRef<T>(null)
  const [width, setWidth] = React.useState(0)
  React.useLayoutEffect(() => {
    const node = ref.current!
    const read = () => setWidth(node.clientWidth)
    read()
    const watch = new ResizeObserver(read)
    watch.observe(node)
    return () => watch.disconnect()
  }, [])
  return [ref, width] as const
}

export type ChartTipRow = { label: string; value: string; color?: string }

/** A readout next to a point of the plot. It stays inside its positioned parent. */
export function ChartTip({
  x,
  y,
  title,
  value,
  rows = [],
}: {
  /** Percent from the left. */ x: number
  /** Percent from the top. Puts the readout above this point instead of beside it. */ y?: number
  title: React.ReactNode
  value?: React.ReactNode
  rows?: ChartTipRow[]
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const placed = React.useRef(false)
  React.useLayoutEffect(() => {
    const node = ref.current!
    const parent = node.offsetParent as HTMLElement | null
    if (!parent) return
    const at = (x / 100) * parent.clientWidth
    const beside = at + 12 + node.offsetWidth <= parent.clientWidth ? at + 12 : at - 12 - node.offsetWidth
    const left = Math.max(0, Math.min(parent.clientWidth - node.offsetWidth, y === undefined ? beside : at - node.offsetWidth / 2))
    const top = y === undefined ? 0 : (y / 100) * parent.clientHeight - node.offsetHeight - 8
    if (!placed.current) node.style.transition = "none"
    node.style.translate = `${Math.round(left)}px ${Math.round(top)}px`
    if (!placed.current) {
      void node.offsetWidth
      node.style.transition = ""
      placed.current = true
    }
  })
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute top-0 left-0 z-20 w-max max-w-64 rounded-lg bg-popover px-2.5 py-2 text-left text-xs text-popover-foreground shadow-[0_1px_2px_rgb(0_0_0/0.06),0_8px_24px_-6px_rgb(0_0_0/0.18)] ring-1 ring-foreground/10 transition-[translate] duration-150 ease-out motion-reduce:transition-none dark:shadow-[0_8px_24px_-6px_rgb(0_0_0/0.7)]"
    >
      <div className="flex justify-between gap-4 font-medium">
        <span>{title}</span>
        {value !== undefined && <span className="tabular-nums">{value}</span>}
      </div>
      {rows.length > 0 && (
        <div className="mt-1">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center gap-2 leading-5">
              {row.color && <span className="size-2 shrink-0 rounded-[3px]" style={{ background: row.color }} />}
              <span className="text-muted-foreground">{row.label}</span>
              <span className="ml-auto pl-3 font-medium tabular-nums">{row.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/** The scale on the left. Its column is as wide as its longest label. */
export function ChartScale({ ticks, format }: { ticks: number[]; format: (value: number) => string }) {
  return (
    <div aria-hidden className="mb-6 flex shrink-0 flex-col-reverse justify-between text-right text-[11px] text-muted-foreground tabular-nums">
      {ticks.map((tick) => (
        <span key={tick} className="flex h-0 items-center justify-end whitespace-nowrap">
          {format(tick)}
        </span>
      ))}
    </div>
  )
}

/** Hairlines at the scale values, with a solid one at 0. */
export function ChartGrid({ ticks }: { ticks: number[] }) {
  return ticks.map((tick, i) => (
    <span
      key={tick}
      aria-hidden
      className={cn("pointer-events-none absolute inset-x-0 border-t", tick === 0 ? "border-foreground/15" : "border-dashed border-border/80")}
      style={{ bottom: `${(i / (ticks.length - 1)) * 100}%` }}
    />
  ))
}

/** Labels under the plot. It drops some when they would touch. */
export function ChartLabels({ labels, spread = "bands", active }: { labels: string[]; spread?: "bands" | "points"; active?: number | null }) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const last = labels.length - 1
  const need = Math.max(0, ...labels.map((label) => label.length)) * 6.2 + 10
  const stride = width ? Math.max(1, Math.ceil((labels.length * need) / width)) : Math.ceil(labels.length / 6)
  // Counting back from the end keeps the latest label.
  const shown = (i: number) => (last - i) % stride === 0
  return (
    <div ref={ref} aria-hidden className="relative h-6 text-[11px] text-muted-foreground">
      {labels.map((label, i) => {
        const x = spread === "bands" ? ((i + 0.5) / labels.length) * 100 : last ? (i / last) * 100 : 50
        // A label at the end may hang over the edge a little, not more.
        const over = Math.max(0, label.length * 3.1 - 12 - (1 - x / 100) * width)
        return (
          shown(i) && (
            <span
              key={i}
              className={cn(
                "absolute bottom-0 -translate-x-1/2 whitespace-nowrap leading-4 transition-colors",
                active === i && "font-medium text-foreground"
              )}
              style={{ left: `calc(${x}% - ${over}px)` }}
            >
              {label}
            </span>
          )
        )
      })}
    </div>
  )
}

/** The same numbers for screen readers. */
export function ChartTable({ title, head, rows }: { title: string; head: string[]; rows: string[][] }) {
  return (
    <table className="sr-only">
      <caption>{title}</caption>
      <thead>
        <tr>
          {head.map((cell, i) => (
            <th key={i} scope="col">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ...cells], i) => (
          <tr key={i}>
            <th scope="row">{name}</th>
            {cells.map((cell, n) => (
              <td key={n}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function ChartEmpty({ children = "No data yet" }: { children?: React.ReactNode }) {
  return (
    <div className="absolute inset-0 grid place-items-center text-center text-xs text-muted-foreground">
      <span className="rounded-md bg-card px-2 py-1">{children}</span>
    </div>
  )
}

/** Point at the chart, or focus it and use the arrow keys, to read each value. */
export function LineChart({
  title,
  labels,
  series,
  area = true,
  curve = "smooth",
  format,
  formatTick = format ?? shortNumber,
  bare,
  legend,
  fit,
  height = bare ? 96 : 208,
  empty,
  className,
  ...props
}: LineChartProps) {
  const id = React.useId()
  const read = format ?? fullNumber
  const { at, plot } = useReadout(labels.length, "points")
  const all = series.flatMap((s) => s.values)
  const ticks = niceScale(all, 4, fit)
  const floor = ticks[0]
  const max = ticks.at(-1)!
  const last = labels.length - 1
  const x = (i: number) => (last > 0 ? (i / last) * 100 : 50)
  const y = (value: number) => 100 - ((value - floor) / (max - floor)) * 100
  const base = Math.min(100, y(0))
  const color = (i: number) => series[i].color ?? seriesColors[i % seriesColors.length]
  const has = (s: Series, i: number) => Number.isFinite(s.values[i])
  const dot = (s: Series, i: number, n: number, className: string) => (
    <span
      key={s.label}
      aria-hidden
      className={cn("pointer-events-none absolute -translate-1/2 rounded-full ring-2 ring-card", className)}
      style={{ left: `${x(n)}%`, top: `${y(s.values[n])}%`, background: color(i) }}
    />
  )
  return (
    <figure className={cn("w-full text-[11px] text-muted-foreground", className)} {...props}>
      {legend && (
        <figcaption className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-xs">
          {series.map((s, i) => (
            <span key={s.label} className="flex items-center gap-1.5">
              <span aria-hidden className={cn("h-0 w-3 border-t-2", s.dashed && "border-dashed")} style={{ borderColor: color(i) }} />
              {s.label}
            </span>
          ))}
        </figcaption>
      )}
      <div style={{ height }} className="flex flex-col">
        <div className="flex min-h-0 flex-1 gap-3">
          {!bare && all.length > 0 && <ChartScale ticks={ticks} format={formatTick} />}
          <div className="flex min-w-0 flex-1 flex-col">
            <div
              role="group"
              aria-roledescription="chart"
              aria-label={`${title}. Use the arrow keys to read each point.`}
              {...plot}
              className="relative min-h-0 flex-1 touch-pan-y rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
            >
              {!bare && <ChartGrid ticks={ticks} />}
              {!all.length && <ChartEmpty>{empty}</ChartEmpty>}
              <svg
                aria-hidden
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 size-full overflow-visible transition-[clip-path] duration-700 ease-out [clip-path:inset(-10px)] motion-safe:starting:[clip-path:inset(-10px_100%_-10px_-10px)]"
              >
                {series.map((s, i) => {
                  const line = linePath(
                    s.values.map((value, n) => [x(n), y(value)]),
                    curve
                  )
                  const morph = "transition-[d] duration-300 ease-out motion-reduce:transition-none"
                  return (
                    <g key={s.label}>
                      {area && !s.dashed && s.values.length > 1 && (
                        <>
                          <linearGradient id={`${id}${i}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={color(i)} stopOpacity="0.2" />
                            <stop offset="100%" stopColor={color(i)} stopOpacity="0" />
                          </linearGradient>
                          <path d={`${line} L${x(s.values.length - 1)} ${base} L0 ${base} Z`} fill={`url(#${id}${i})`} className={morph} />
                        </>
                      )}
                      <path
                        d={line}
                        fill="none"
                        stroke={color(i)}
                        strokeWidth="2"
                        strokeDasharray={s.dashed ? "4 4" : undefined}
                        strokeLinejoin="round"
                        strokeLinecap={s.dashed ? undefined : "round"}
                        vectorEffect="non-scaling-stroke"
                        className={morph}
                      />
                    </g>
                  )
                })}
              </svg>
              {at === null && series.map((s, i) => !s.dashed && s.values.length > 0 && dot(s, i, s.values.length - 1, "size-2"))}
              {at !== null && (
                <>
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-foreground/25" style={{ left: `${x(at)}%` }} />
                  {series.map((s, i) => has(s, at) && dot(s, i, at, "size-2.5"))}
                  <ChartTip
                    x={x(at)}
                    title={labels[at]}
                    rows={series.flatMap((s, i) => (has(s, at) ? [{ label: s.label, value: read(s.values[at]), color: color(i) }] : []))}
                  />
                </>
              )}
            </div>
            {!bare && <ChartLabels labels={labels} spread="points" active={at} />}
          </div>
        </div>
      </div>
      <span aria-live="polite" className="sr-only">
        {at !== null &&
          `${labels[at]}: ${series
            .filter((s) => has(s, at))
            .map((s) => `${s.label} ${read(s.values[at])}`)
            .join(", ")}`}
      </span>
      <ChartTable
        title={title}
        head={["Point", ...series.map((s) => s.label)]}
        rows={labels.map((label, i) => [label, ...series.map((s) => (has(s, i) ? read(s.values[i]) : ""))])}
      />
    </figure>
  )
}
