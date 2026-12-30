"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

export type PickItem = {
  id: string
  name: string
  count: number
  /** Aisle letter and shelf number, such as "C7". Odd numbers are on the left. */
  shelf: string
  picked?: boolean
}

export type PickRouteProps = {
  items: PickItem[]
  /** Called when an item is picked or put back. */
  onItemsChange: (items: PickItem[]) => void
  /** How many aisles there are. The first is A. */
  aisles?: number
  /** Shelves on each side of an aisle. */
  shelves?: number
  /** How full each shelf is, from 0 to 1, by shelf name. */
  stock?: Record<string, number>
  /** Length of one shelf in meters, for the walking distance. */
  shelfLength?: number
  className?: string
}

const step = 26
const gap = 88
const top = 44
const letterOf = (aisle: number) => String.fromCharCode(65 + aisle)
type Point = [x: number, y: number]

/** Walks up one aisle and down the next, and skips aisles without a pick. Returns the corners of the walk and the items in order. */
export function planRoute(items: PickItem[], aisles: number, shelves: number) {
  const [low, high] = [top + shelves * step + 16, top - 16]
  const spot = (shelf: string): Point => [gap / 2 + (shelf.charCodeAt(0) - 65) * gap, top + (Math.ceil(Number(shelf.slice(1)) / 2) - 0.5) * step]
  const start: Point = [gap / 2, low + 22]
  const visits = Array.from({ length: aisles }, (_, i) => items.filter((item) => item.shelf[0] === letterOf(i))).filter((list) => list.length)
  const path: Point[] = [start, [start[0], low]]
  const order: PickItem[] = []
  let up = true
  visits.forEach((list, i) => {
    const x = spot(list[0].shelf)[0]
    const sorted = list.toSorted((a, b) => (spot(b.shelf)[1] - spot(a.shelf)[1]) * (up ? 1 : -1))
    order.push(...sorted)
    path.push([x, up ? low : high])
    if (i === visits.length - 1 && up) {
      // No need to walk to the far end of the last aisle.
      const turn = spot(sorted.at(-1)!.shelf)[1]
      path.push([x, turn], [x + 6, turn])
    } else {
      path.push([x, up ? high : low])
      up = !up
    }
  })
  // The way back runs beside the way there, so both can be seen.
  path.push([path.at(-1)![0], low + 6], [start[0] + 6, low + 6], [start[0] + 6, start[1]])
  const length = path.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - path[i][0], y - path[i][1]), 0)
  return { path, order, length, spot }
}

export function PickRoute({ items, onItemsChange, aisles = 5, shelves = 9, stock = {}, shelfLength = 1.2, className }: PickRouteProps) {
  const [pointed, setPointed] = React.useState<string>()
  const line = React.useRef<SVGPathElement>(null)
  const { path, order, length, spot } = planRoute(items, aisles, shelves)
  const next = order.find((item) => !item.picked)
  const [width, height] = [aisles * gap, top + shelves * step + 60]
  const d = path.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ")
  const at = next ? spot(next.shelf) : path[0]
  const meters = Math.round((length / step) * shelfLength)
  const shown = pointed ?? next?.shelf
  React.useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const run = line.current?.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: -18 }], { duration: 900, iterations: Infinity })
    return () => run?.cancel()
  }, [])
  return (
    <div className={cn("@container w-full text-[13px]", className)}>
      <div className="grid gap-4 @2xl:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="self-start overflow-hidden rounded-xl bg-muted/50 ring-1 ring-border/60 ring-inset">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={`Walk of about ${meters} meters past ${items.length} shelves`}
            className="block w-full"
            onPointerLeave={() => setPointed(undefined)}
          >
            {Array.from({ length: aisles }, (_, a) => {
              const x = gap / 2 + a * gap
              return (
                <g key={a}>
                  <text x={x} y={18} textAnchor="middle" className="fill-muted-foreground text-[13px] font-semibold">
                    {letterOf(a)}
                  </text>
                  {Array.from({ length: shelves * 2 }, (_, i) => {
                    const shelf = `${letterOf(a)}${i + 1}`
                    const left = i % 2 === 0
                    const y = top + Math.floor(i / 2) * step
                    const full = stock[shelf] ?? 0
                    const item = items.find((one) => one.shelf === shelf)
                    const active = item === next && item
                    return (
                      <g key={shelf} onPointerEnter={() => setPointed(shelf)}>
                        <rect
                          x={left ? x - 41 : x + 15}
                          y={y + 1}
                          width={26}
                          height={step - 2}
                          rx={3}
                          className={cn(
                            "transition-[fill] duration-300",
                            item
                              ? item.picked
                                ? "fill-emerald-600"
                                : active
                                  ? "fill-brand-600 dark:fill-brand-500"
                                  : "fill-brand-500/40"
                              : "fill-background stroke-border dark:fill-foreground/6"
                          )}
                        />
                        {!item && full > 0 && (
                          <rect
                            x={left ? x - 38 : x + 18}
                            y={y + step - 5}
                            width={20 * full}
                            height={2.5}
                            rx={1.25}
                            className={full < 0.2 ? "fill-red-500" : "fill-foreground/30"}
                          />
                        )}
                        {item && (
                          <text
                            x={left ? x - 28 : x + 28}
                            y={y + step / 2 + 4.5}
                            textAnchor="middle"
                            className={cn("text-[12px] font-semibold", item.picked || active ? "fill-white" : "fill-brand-800 dark:fill-brand-100")}
                          >
                            {item.picked ? "✓" : order.indexOf(item) + 1}
                          </text>
                        )}
                      </g>
                    )
                  })}
                </g>
              )
            })}
            <path d={d} fill="none" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" className="stroke-brand-500/14" />
            <path
              ref={line}
              d={d}
              fill="none"
              strokeWidth={2.5}
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeDasharray="10 8"
              className="stroke-brand-600 dark:stroke-brand-400"
            />
            <g transform={`translate(${path[0][0] + 3} ${path[0][1]})`}>
              <rect x={-27} y={-8} width={54} height={22} rx={6} className="fill-foreground" />
              <text y={7} textAnchor="middle" className="fill-background text-[12px] font-medium">
                Start
              </text>
            </g>
            <g
              style={{ transform: `translate(${at[0]}px, ${at[1]}px)` }}
              className="transition-transform duration-700 ease-in-out motion-reduce:transition-none"
            >
              <circle r={12} className="fill-brand-500/25 motion-safe:animate-pulse" />
              <circle r={6.5} strokeWidth={2.5} className="fill-brand-600 stroke-white" />
            </g>
          </svg>
          <p className="flex h-9 items-center justify-between gap-3 border-t border-border/60 px-3 text-xs text-muted-foreground tabular-nums">
            <span>
              Shelf <span className="font-medium text-foreground">{shown ?? "none"}</span>
              {shown && stock[shown] !== undefined && `, ${Math.round(stock[shown] * 100)}% full`}
            </span>
            <span>About {meters} m to walk</span>
          </p>
        </div>
        <div className="min-w-0">
          <div className="flex items-baseline justify-between gap-2">
            <h4 className="font-semibold">Pick in this order</h4>
            <span role="status" className="text-xs text-muted-foreground tabular-nums">
              {items.filter((item) => item.picked).length} of {items.length}
            </span>
          </div>
          <ol className="mt-2 space-y-1">
            {order.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={Boolean(item.picked)}
                  onPointerEnter={() => setPointed(item.shelf)}
                  onPointerLeave={() => setPointed(undefined)}
                  onClick={() => onItemsChange(items.map((one) => (one === item ? { ...item, picked: !item.picked } : one)))}
                  className={cn(
                    "flex min-h-12 w-full items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left outline-none transition-colors hover:bg-muted/70 focus-visible:ring-2 focus-visible:ring-ring",
                    item === next && "bg-brand-500/10 hover:bg-brand-500/14"
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors",
                      item.picked ? "bg-emerald-600 text-white" : item === next ? "bg-brand-600 text-white dark:bg-brand-500" : "bg-foreground/8"
                    )}
                  >
                    {item.picked ? <Check className="size-3.5" /> : i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("block truncate font-medium", item.picked && "text-muted-foreground line-through")}>{item.name}</span>
                    <span className="block text-xs text-muted-foreground tabular-nums">Take {item.count}</span>
                  </span>
                  <span className="font-mono text-sm font-semibold">{item.shelf}</span>
                </button>
              </li>
            ))}
          </ol>
          {!next && (
            <p className="mt-3 rounded-xl bg-emerald-500/12 px-3 py-2.5 text-emerald-800 dark:text-emerald-300">
              All picked. Walk back to the start to pack.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
