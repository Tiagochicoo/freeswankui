"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { ChartTip, fullNumber, useWidth } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type TreemapItem = { id: string; label: string; value: number; tone?: Tone; detail?: string }
type Rect = { x: number; y: number; w: number; h: number }

/** Splits a box into tiles that stay close to square. */
export function squarify(values: number[], { x, y, w, h }: Rect): Rect[] {
  const total = values.reduce((a, b) => a + b, 0)
  if (!values.length || total <= 0) return values.map(() => ({ x, y, w: 0, h: 0 }))
  const wide = w >= h
  const side = wide ? h : w
  const scale = (w * h) / total
  const worst = (row: number[]) => {
    const area = row.reduce((a, b) => a + b, 0) * scale
    const depth = area / side
    return Math.max(
      ...row.map((v) => {
        const len = Math.max((v * scale) / depth, 0.001)
        return Math.max(len / depth, depth / len)
      })
    )
  }
  let n = 1
  while (n < values.length && worst(values.slice(0, n + 1)) <= worst(values.slice(0, n))) n++
  const row = values.slice(0, n)
  const sum = row.reduce((a, b) => a + b, 0)
  const depth = (sum * scale) / side
  let at = 0
  const placed = row.map((v) => {
    const len = (v / sum) * side
    const rect = wide ? { x, y: y + at, w: depth, h: len } : { x: x + at, y, w: len, h: depth }
    at += len
    return rect
  })
  return [...placed, ...squarify(values.slice(n), wide ? { x: x + depth, y, w: w - depth, h } : { x, y: y + depth, w, h: h - depth })]
}

export type TreemapProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
  label: string
  items: TreemapItem[]
  format?: (value: number) => string
  selected?: string
  onSelect?: (id: string) => void
  /** Drawn inside a tile, under its label. */
  renderTile?: (item: TreemapItem) => React.ReactNode
}

const order: Tone[] = ["blue", "green", "violet", "amber", "gray", "red"]

/** Names that would not fit are left out, and the readout has them. */
export function Treemap({ label, items, format = fullNumber, selected, onSelect, renderTile, className, ...props }: TreemapProps) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const [over, setOver] = React.useState<{ id: string; x: number; y: number }>()
  const sorted = items.filter((item) => item.value > 0).toSorted((a, b) => b.value - a.value)
  const total = sorted.reduce((sum, item) => sum + item.value, 0)
  const rects = squarify(
    sorted.map((item) => item.value),
    { x: 0, y: 0, w: 160, h: 100 }
  )
  const place = new Map(sorted.map((item, i) => [item.id, rects[i]]))
  const share = (value: number) => {
    const percent = (value / total) * 100
    return percent < 1 ? "<1%" : `${Math.round(percent)}%`
  }
  // One unit of the 160 by 100 box in pixels. Before the first measure, assume a card.
  const unit = (width || 480) / 160
  const shown = over && items.find((item) => item.id === over.id && item.value > 0)
  const follow = (event: React.PointerEvent, id: string) => {
    const box = ref.current!.getBoundingClientRect()
    setOver({ id, x: ((event.clientX - box.left) / box.width) * 100, y: ((event.clientY - box.top) / box.height) * 100 })
  }
  return (
    <div ref={ref} className={cn("relative aspect-[8/5] w-full text-[13px]", className)} onPointerLeave={() => setOver(undefined)} {...props}>
      {!sorted.length && (
        <p className="grid size-full place-items-center rounded-lg bg-muted/50 text-xs text-muted-foreground">Nothing to show yet</p>
      )}
      <ul aria-label={label} className="absolute -inset-[1.5px]">
        {items.map((item, i) => {
          const rect = place.get(item.id)
          if (!rect) return null
          const [wide, tall] = [rect.w * unit, rect.h * unit]
          // A tile shows its name, its value and its share as room allows.
          const body = wide > 44 && tall > 26 && (
            <>
              <span className={cn("block w-full truncate leading-tight font-medium", wide > 130 && tall > 100 && "text-sm")}>{item.label}</span>
              {tall > 54 && <span className="mt-0.5 block w-full truncate text-xs tabular-nums opacity-85">{item.detail ?? format(item.value)}</span>}
              {renderTile?.(item)}
              {wide > 90 && tall > 84 && (
                <span
                  aria-hidden
                  className={cn(
                    "mt-auto font-semibold tracking-[-0.03em] tabular-nums",
                    wide * tall > 14_000 ? "text-2xl leading-7" : "text-base leading-5"
                  )}
                >
                  {share(item.value)}
                </span>
              )}
            </>
          )
          const tile = cn(
            "absolute inset-[1.5px] flex flex-col items-start overflow-hidden rounded-lg text-left transition-shadow",
            wide > 60 && tall > 54 ? "p-2.5" : "px-2 py-1",
            tones[item.tone ?? order[i % order.length]].soft,
            selected === item.id
              ? "shadow-[inset_0_0_0_2px_currentColor]"
              : over?.id === item.id
                ? "shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,currentColor_55%,transparent)]"
                : "shadow-[inset_0_0_0_1px_color-mix(in_oklab,currentColor_12%,transparent)]"
          )
          return (
            <li
              key={item.id}
              onPointerMove={(event) => follow(event, item.id)}
              className="absolute transition-[left,top,width,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ left: `${rect.x / 1.6}%`, top: `${rect.y}%`, width: `${rect.w / 1.6}%`, height: `${rect.h}%` }}
            >
              {onSelect ? (
                <button
                  type="button"
                  aria-pressed={selected === item.id}
                  aria-label={`${item.label}, ${format(item.value)}, ${share(item.value)}`}
                  onClick={() => onSelect(item.id)}
                  onFocus={(event) =>
                    event.currentTarget.matches(":focus-visible") && setOver({ id: item.id, x: (rect.x + rect.w / 2) / 1.6, y: rect.y + rect.h / 2 })
                  }
                  onBlur={() => setOver(undefined)}
                  className={cn(tile, "outline-none focus-visible:ring-2 focus-visible:ring-ring")}
                >
                  {body}
                </button>
              ) : (
                <div className={tile}>{body || <span className="sr-only">{`${item.label}, ${format(item.value)}`}</span>}</div>
              )}
            </li>
          )
        })}
      </ul>
      {shown && (
        <ChartTip x={over.x} y={over.y} title={shown.label} value={format(shown.value)} rows={[{ label: "Share", value: share(shown.value) }]} />
      )}
    </div>
  )
}
