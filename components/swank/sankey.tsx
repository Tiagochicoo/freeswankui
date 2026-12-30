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

export function Sankey({ label, nodes, links, height = 260, format = (value) => value.toLocaleString("en-US"), className }: SankeyProps) {
  const [over, setOver] = React.useState<string>()
  const width = 760
  const [box, gap] = [150, 12]
  const columns = Math.max(...nodes.map((node) => node.column)) + 1
  const flow = (id: string) =>
    Math.max(
      links.filter((l) => l.to === id).reduce((s, l) => s + l.value, 0),
      links.filter((l) => l.from === id).reduce((s, l) => s + l.value, 0)
    )
  const minimum = 34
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
    const heights = list.map((node) => Math.max(minimum, flow(node.id) * scale))
    let y = (height - heights.reduce((a, b) => a + b, 0) - gap * (list.length - 1)) / 2
    list.forEach((node, i) => {
      place.set(node.id, { x: (c * (width - box)) / (columns - 1), y, h: heights[i], pad: (heights[i] - flow(node.id) * scale) / 2 })
      y += heights[i] + gap
    })
  }
  const out = new Map<string, number>()
  const into = new Map<string, number>()
  const bands = links.map((link) => {
    const [a, b] = [place.get(link.from)!, place.get(link.to)!]
    const size = link.value * scale
    const y1 = a.y + a.pad + (out.get(link.from) ?? 0) + size / 2
    const y2 = b.y + b.pad + (into.get(link.to) ?? 0) + size / 2
    out.set(link.from, (out.get(link.from) ?? 0) + size)
    into.set(link.to, (into.get(link.to) ?? 0) + size)
    const [x1, x2] = [a.x + box, b.x]
    return { ...link, size, d: `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}` }
  })
  return (
    <div className={cn("w-full overflow-x-auto text-[13px]", className)}>
      <div className="relative mx-auto" style={{ width, height }} onMouseLeave={() => setOver(undefined)}>
        <svg role="img" aria-label={label} width={width} height={height} className="absolute inset-0">
          {bands.map((band) => {
            const tone = nodes.find((node) => node.id === band.to)?.tone ?? nodes.find((node) => node.id === band.from)?.tone ?? "blue"
            const on = !over || over === band.from || over === band.to
            return (
              <path
                key={`${band.from}-${band.to}`}
                d={band.d}
                fill="none"
                strokeWidth={Math.max(1.5, band.size)}
                className={cn("transition-opacity duration-200", tones[tone].stroke)}
                opacity={on ? 0.25 : 0.06}
              >
                <title>{`${nodes.find((n) => n.id === band.from)?.label} to ${nodes.find((n) => n.id === band.to)?.label}: ${format(band.value)}`}</title>
              </path>
            )
          })}
        </svg>
        {nodes.map((node) => {
          const at = place.get(node.id)!
          return (
            <div
              key={node.id}
              onMouseEnter={() => setOver(node.id)}
              className="absolute flex items-center gap-2 overflow-hidden rounded-lg bg-card px-2.5 shadow-xs ring-1 ring-border/70"
              style={{ left: at.x, top: at.y, width: box, height: at.h }}
            >
              <span aria-hidden className={cn("absolute inset-y-0 left-0 w-1", tones[node.tone ?? "blue"].solid)} />
              <span className="min-w-0 flex-1 truncate">{node.label}</span>
              <span className="text-xs text-muted-foreground tabular-nums">{node.detail ?? format(flow(node.id))}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
