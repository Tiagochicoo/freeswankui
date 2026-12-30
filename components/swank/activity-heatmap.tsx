"use client"

import * as React from "react"

import { ChartEmpty, ChartTip, useWidth } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type ActivityHeatmapProps = Omit<React.ComponentProps<"figure">, "title"> & {
  title: string
  /** One row per day, one number per column. */
  rows: { label: string; values: number[] }[]
  columns: string[]
  format?: (value: number) => string
  /** Words at the two ends of the color key. */
  ends?: [low: string, high: string]
}

const level = (value: number, max: number) => (max > 0 && value > 0 ? 0.08 + 0.92 * (value / max) ** 1.25 : 0)

/** Point at a square, or focus the grid and use the arrow keys, to read it. */
export function ActivityHeatmap({ title, rows, columns, format = String, ends = ["Quiet", "Busy"], className, ...props }: ActivityHeatmapProps) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const table = React.useRef<HTMLTableElement>(null)
  const [at, setAt] = React.useState<{ r: number; c: number; x: number; y: number }>()
  const max = Math.max(0, ...rows.flatMap((row) => row.values))
  const peak = max > 0 ? rows.flatMap((row, r) => row.values.map((value, c) => ({ r, c, value }))).find((cell) => cell.value === max) : undefined
  const every = Math.max(1, Math.ceil((columns.length * 42) / Math.max(1, width - 36)))
  // Whole steps such as 1, 2, 3 and 6 read best on a clock.
  const stride = [1, 2, 3, 6, 12].find((n) => n >= every) ?? every
  const go = (r: number, c: number) => {
    const [row, column] = [Math.max(0, Math.min(rows.length - 1, r)), Math.max(0, Math.min(columns.length - 1, c))]
    const cell = table.current?.rows[row + 1]?.cells[column + 1]
    if (!cell || !ref.current) return
    const [box, own] = [ref.current.getBoundingClientRect(), cell.getBoundingClientRect()]
    setAt({ r: row, c: column, x: ((own.left + own.width / 2 - box.left) / box.width) * 100, y: ((own.top - box.top) / box.height) * 100 })
  }
  const start = peak ?? { r: 0, c: 0 }
  return (
    <figure className={cn("w-full text-[11px]", className)} {...props}>
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 text-[13px]">
        <span className="font-medium">{title}</span>
        {peak && (
          <span className="text-muted-foreground tabular-nums">
            Busiest: {rows[peak.r].label} {columns[peak.c]}, {format(peak.value)}
          </span>
        )}
      </figcaption>
      <div
        ref={ref}
        role="group"
        aria-label={`${title}. Use the arrow keys to read each square.`}
        tabIndex={rows.length ? 0 : undefined}
        className="relative rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
        onPointerLeave={(event) => event.pointerType === "mouse" && setAt(undefined)}
        onBlur={() => setAt(undefined)}
        onFocus={(event) => event.currentTarget.matches(":focus-visible") && !at && go(start.r, start.c)}
        onKeyDown={(event) => {
          const move = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[event.key]
          if (event.key === "Escape") setAt(undefined)
          if (!move) return
          event.preventDefault()
          const from = at ?? start
          go(from.r + move[0], from.c + move[1])
        }}
      >
        <table ref={table} className="w-full table-fixed border-separate border-spacing-[1.5px]">
          <thead>
            <tr>
              <td className="w-9" />
              {columns.map((column, i) => (
                <th
                  key={column}
                  scope="col"
                  className={cn("h-6 font-normal text-muted-foreground transition-colors", at?.c === i && "text-foreground")}
                >
                  <span className="relative flex h-4 items-center justify-center whitespace-nowrap">
                    {i % stride === 0 && (!at || i === at.c || Math.abs(i - at.c) >= every) ? column : <span className="sr-only">{column}</span>}
                    {at?.c === i && i % stride !== 0 && (
                      <span aria-hidden className="absolute">
                        {column}
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={row.label}>
                <th scope="row" className={cn("text-left font-normal text-muted-foreground transition-colors", at?.r === r && "text-foreground")}>
                  {row.label}
                </th>
                {row.values.map((value, c) => {
                  const on = at?.r === r && at.c === c
                  return (
                    <td
                      key={c}
                      onPointerEnter={() => go(r, c)}
                      onPointerDown={() => go(r, c)}
                      className={cn("relative h-6 rounded-[min(5px,var(--radius,5px))] bg-foreground/5 outline-offset-1 outline-foreground", on && "z-10 outline-[1.5px]")}
                    >
                      <span className="block size-full rounded-[min(5px,var(--radius,5px))] bg-brand-600 dark:bg-brand-500" style={{ opacity: level(value, max) }} />
                      {!at && peak?.r === r && peak.c === c && (
                        <span aria-hidden className="absolute top-1/2 left-1/2 size-1.5 -translate-1/2 rounded-full bg-white" />
                      )}
                      <span className="sr-only">{format(value)}</span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && (
          <div className="relative h-32">
            <ChartEmpty />
          </div>
        )}
        {at && rows[at.r] && (
          <ChartTip x={at.x} y={at.y} title={`${rows[at.r].label} ${columns[at.c]}`} value={format(rows[at.r].values[at.c] ?? 0)} />
        )}
      </div>
      <span aria-live="polite" className="sr-only">
        {at && rows[at.r] && `${rows[at.r].label} ${columns[at.c]}: ${format(rows[at.r].values[at.c] ?? 0)}`}
      </span>
      <div aria-hidden className="mt-2.5 flex items-center justify-end gap-1 text-muted-foreground">
        <span className="mr-0.5">{ends[0]}</span>
        {[0, 0.25, 0.5, 0.75, 1].map((n) => (
          <span key={n} className="size-2.5 overflow-hidden rounded-[3px] bg-foreground/5">
            <span className="block size-full bg-brand-600 dark:bg-brand-500" style={{ opacity: level(n, 1) }} />
          </span>
        ))}
        <span className="ml-0.5">{ends[1]}</span>
      </div>
    </figure>
  )
}
