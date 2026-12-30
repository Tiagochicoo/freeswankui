"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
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

export type TreemapProps = {
  label: string
  items: TreemapItem[]
  format?: (value: number) => string
  selected?: string
  onSelect?: (id: string) => void
  /** Drawn inside a tile, under its label. */ renderTile?: (item: TreemapItem) => React.ReactNode
  className?: string
}

export function Treemap({
  label,
  items,
  format = (value) => value.toLocaleString("en-US"),
  selected,
  onSelect,
  renderTile,
  className,
}: TreemapProps) {
  const sorted = items.filter((item) => item.value > 0).toSorted((a, b) => b.value - a.value)
  const rects = squarify(
    sorted.map((item) => item.value),
    { x: 0, y: 0, w: 160, h: 100 }
  )
  const place = new Map(sorted.map((item, i) => [item.id, rects[i]]))
  const order: Tone[] = ["blue", "violet", "amber", "green", "gray", "red"]
  return (
    <ul aria-label={label} className={cn("relative aspect-[8/5] w-full text-[13px]", className)}>
      {items.map((item, i) => {
        const rect = place.get(item.id)
        if (!rect) return null
        const small = rect.w < 18 || rect.h < 16
        const body = !small && (
          <>
            <span className="block truncate font-medium">{item.label}</span>
            {rect.h >= 24 && <span className="block truncate text-xs opacity-85 tabular-nums">{item.detail ?? format(item.value)}</span>}
            {renderTile?.(item)}
          </>
        )
        const style = { left: `${rect.x / 1.6}%`, top: `${rect.y}%`, width: `${rect.w / 1.6}%`, height: `${rect.h}%` }
        const tile = cn(
          "absolute inset-0.5 overflow-hidden rounded-lg p-2 text-left",
          tones[item.tone ?? order[i % 6]].soft,
          selected === item.id && "ring-2 ring-foreground/50"
        )
        return (
          <li
            key={item.id}
            title={`${item.label}, ${format(item.value)}`}
            className="absolute transition-[left,top,width,height] duration-500 ease-out motion-reduce:transition-none"
            style={style}
          >
            {onSelect ? (
              <button
                type="button"
                aria-pressed={selected === item.id}
                aria-label={`${item.label}, ${format(item.value)}`}
                onClick={() => onSelect(item.id)}
                className={cn(tile, "flex flex-col items-start outline-none focus-visible:ring-2 focus-visible:ring-ring")}
              >
                {body}
              </button>
            ) : (
              <div className={tile}>{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
