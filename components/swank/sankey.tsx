"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type SankeyNode = { id: string; label: string; column: number; tone?: Tone; detail?: string }
export type SankeyLink = { from: string; to: string; value: number }
export type SankeyProps = {
  label: string
  nodes: SankeyNode[]
  links: SankeyLink[]
  height?: number
  format?: (value: number) => string
  className?: string
}

const ink: Record<Tone, string> = {
  gray: "text-foreground/45",
  blue: "text-blue-500",
  green: "text-emerald-500",
  amber: "text-amber-500",
  red: "text-red-500",
  violet: "text-violet-500",
}

export function Sankey({ label, nodes, links, height = 260, format = (value) => value.toLocaleString("en-US"), className }: SankeyProps) {
  const [over, setOver] = React.useState<string>()
  const [space, setSpace] = React.useState(760)
  const root = React.useRef<HTMLDivElement>(null)
  const id = React.useId()
  React.useLayoutEffect(() => {
    const read = () => setSpace(root.current!.clientWidth)
    read()
    const observer = new ResizeObserver(read)
    observer.observe(root.current!)
    return () => observer.disconnect()
  }, [])
  const columns = Math.max(...nodes.map((node) => node.column)) + 1
  const width = Math.min(900, Math.max(space, columns * 96))
  // In a narrow place the boxes get slimmer, with the value under the name.
  const slim = width < columns * 200
  const box = slim ? Math.min(150, Math.round((width / columns) * 0.8)) : Math.min(176, Math.round((width / columns) * 0.68))
  const gap = 12
  const flow = (id: string) =>
    Math.max(
      links.filter((l) => l.to === id).reduce((s, l) => s + l.value, 0),
      links.filter((l) => l.from === id).reduce((s, l) => s + l.value, 0)
    )
  const minimum = slim ? 46 : 34
  const scale =
    Math.min(
      ...Array.from({ length: columns }, (_, c) => {
        const list = nodes.filter((node) => node.column === c)
        return (height - gap * (list.length - 1)) / list.reduce((s, node) => s + flow(node.id), 0)
      })
    ) * 0.86
  const place = new Map<string, { x: number; y: number; h: number; pad: number }>()
  for (let c = 0; c < columns; c++) {
    const list = nodes.filter((node) => node.column === c)
    const room = height - gap * (list.length - 1)
    let heights = list.map((node) => Math.max(minimum, flow(node.id) * scale))
    // When the small boxes push a column past the edge, the tall ones give some height back.
    const extra = heights.reduce((a, b) => a + b, 0) - room
    const spare = heights.reduce((sum, h) => sum + h - minimum, 0)
    if (extra > 0 && spare > 0) heights = heights.map((h) => h - (h - minimum) * Math.min(1, extra / spare))
    let y = (height - heights.reduce((a, b) => a + b, 0) - gap * (list.length - 1)) / 2
    list.forEach((node, i) => {
      place.set(node.id, { x: (c * (width - box)) / Math.max(1, columns - 1), y, h: heights[i], pad: Math.max(0, (heights[i] - flow(node.id) * scale) / 2) })
      y += heights[i] + gap
    })
  }
  const tone = (id: string) => nodes.find((node) => node.id === id)?.tone ?? "blue"
  const name = (id: string) => nodes.find((node) => node.id === id)?.label
  const used = { out: new Map<string, number>(), into: new Map<string, number>() }
  /** Hands out the next free stretch on one side of a box. */
  const take = (side: "out" | "into", id: string, value: number) => {
    const at = place.get(id)!
    const total = links.filter((link) => (side === "out" ? link.from : link.to) === id).reduce((s, link) => s + link.value, 0)
    const size = Math.min(value * scale, ((at.h - 2 * at.pad) * value) / total)
    const start = at.y + (at.h - (size / value) * total) / 2 + (used[side].get(id) ?? 0)
    used[side].set(id, (used[side].get(id) ?? 0) + size)
    return [start, start + Math.max(1.5, size)]
  }
  const bands = links
    .filter((link) => link.value > 0 && place.has(link.from) && place.has(link.to))
    .map((link) => {
      const [a, b] = [take("out", link.from, link.value), take("into", link.to, link.value)]
      const [x1, x2] = [place.get(link.from)!.x + box - 4, place.get(link.to)!.x + 4]
      const mid = (x1 + x2) / 2
      return { ...link, d: `M${x1} ${a[0]}C${mid} ${a[0]} ${mid} ${b[0]} ${x2} ${b[0]}V${b[1]}C${mid} ${b[1]} ${mid} ${a[1]} ${x1} ${a[1]}Z`, x1, x2 }
    })
  return (
    <div ref={root} className={cn("w-full overflow-x-auto text-[13px]", className)}>
      <div className="relative mx-auto" style={{ width, height }} onMouseLeave={() => setOver(undefined)}>
        <svg role="img" aria-label={label} width={width} height={height} className="absolute inset-0">
          {bands.map((band, i) => {
            const on = !over || over === band.from || over === band.to
            return (
              <React.Fragment key={`${band.from}-${band.to}`}>
                <linearGradient id={`${id}${i}`} gradientUnits="userSpaceOnUse" x1={band.x1} x2={band.x2}>
                  <stop offset="0.1" stopColor="currentColor" className={ink[tone(band.from)]} />
                  <stop offset="0.9" stopColor="currentColor" className={ink[tone(band.to)]} />
                </linearGradient>
                <path
                  d={band.d}
                  fill={`url(#${id}${i})`}
                  className="transition-opacity duration-200 motion-reduce:transition-none"
                  opacity={on ? (over ? 0.42 : 0.26) : 0.07}
                >
                  <title>{`${name(band.from)} to ${name(band.to)}: ${format(band.value)}`}</title>
                </path>
              </React.Fragment>
            )
          })}
        </svg>
        {nodes.map((node) => {
          const at = place.get(node.id)!
          return (
            <div
              key={node.id}
              onMouseEnter={() => setOver(node.id)}
              className={cn(
                "absolute flex overflow-hidden rounded-lg bg-card pr-2.5 pl-3.5 ring-1 ring-border ring-inset",
                slim ? "flex-col justify-center gap-0.5 pr-1.5 pl-2.5" : "items-center gap-2"
              )}
              style={{ left: at.x, top: at.y, width: box, height: at.h }}
            >
              <span aria-hidden className={cn("absolute inset-y-0 left-0 w-1", tones[node.tone ?? "blue"].solid)} />
              <span className={cn("min-w-0", slim ? "line-clamp-2 text-[11px] leading-3.5 text-balance" : "flex-1 truncate")}>{node.label}</span>
              <span className={cn("text-muted-foreground tabular-nums", slim ? "text-[11px] leading-3.5" : "text-xs")}>{node.detail ?? format(flow(node.id))}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
