"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { ChartTip, fullNumber, useWidth } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type SankeyNode = { id: string; label: string; column: number; tone?: Tone; detail?: string }
export type SankeyLink = { from: string; to: string; value: number }
export type SankeyProps = Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  nodes: SankeyNode[]
  links: SankeyLink[]
  /** Least height in pixels. It grows when a column has many nodes. */
  height?: number
  format?: (value: number) => string
}

const colors: Record<Tone, string> = {
  gray: "color-mix(in oklab, var(--foreground) 45%, transparent)",
  blue: "var(--color-blue-500)",
  green: "var(--color-emerald-500)",
  amber: "var(--color-amber-500)",
  red: "var(--color-red-500)",
  violet: "var(--color-violet-500)",
}

/** Point at a node, or tab to it, to follow everything that flows through it. */
export function Sankey({ label, nodes, links, height = 260, format = fullNumber, className, ...props }: SankeyProps) {
  const id = React.useId()
  const [ref, room] = useWidth<HTMLDivElement>()
  const [over, setOver] = React.useState<{ node: string } | { band: number; x: number; y: number }>()
  const columns = Math.max(0, ...nodes.map((node) => node.column)) + 1
  // It fills its parent, and scrolls sideways once the names would no longer fit.
  const width = Math.max(columns * 80 + (columns - 1) * 14, Math.min(1100, (room || 762) - 2))
  const slim = width < columns * 170
  const box = Math.max(80, Math.min(170, width / columns / (slim ? 1.3 : 1.7)))
  const gap = 12
  const minimum = slim ? 46 : 34
  const flow = (node: string) => {
    const sum = (key: "from" | "to") => links.filter((l) => l[key] === node).reduce((all, l) => all + l.value, 0)
    return Math.max(sum("to"), sum("from"))
  }
  const lists = Array.from({ length: columns }, (_, c) => nodes.filter((node) => node.column === c))
  const least = Math.max(height, ...lists.map((list) => list.length * minimum + gap * (list.length - 1)))
  // The largest scale at which every column fits, with its small nodes held at the minimum.
  const tall = (list: SankeyNode[], scale: number) =>
    list.reduce((sum, node) => sum + Math.max(minimum, flow(node.id) * scale), 0) + gap * (list.length - 1)
  let [scale, high] = [0, least / Math.max(1e-9, ...lists.map((list) => list.reduce((sum, node) => sum + flow(node.id), 0)))]
  for (let i = 0; i < 24; i++) {
    const middle = (scale + high) / 2
    if (lists.every((list) => tall(list, middle) <= least)) scale = middle
    else high = middle
  }
  const place = new Map<string, { x: number; y: number; h: number; pad: number }>()
  lists.forEach((list, c) => {
    let y = (least - tall(list, scale)) / 2
    for (const node of list) {
      const size = flow(node.id) * scale
      const h = Math.max(minimum, size)
      place.set(node.id, { x: columns > 1 ? (c * (width - box)) / (columns - 1) : 0, y, h, pad: (h - size) / 2 })
      y += h + gap
    }
  })
  const used = { out: new Map<string, number>(), into: new Map<string, number>() }
  const take = (side: Map<string, number>, node: string, size: number) => {
    const from = side.get(node) ?? 0
    side.set(node, from + size)
    return from
  }
  const bands = links.flatMap((link) => {
    const [a, b] = [place.get(link.from), place.get(link.to)]
    if (!a || !b || link.value <= 0) return []
    const size = link.value * scale
    const y1 = a.y + a.pad + take(used.out, link.from, size)
    const y2 = b.y + b.pad + take(used.into, link.to, size)
    const [x1, x2] = [a.x + box, b.x]
    const middle = (x1 + x2) / 2
    const h = Math.max(1.5, size)
    return [
      {
        ...link,
        x1,
        x2,
        // A closed shape keeps its thickness at both ends, which a thick line on a steep curve does not.
        d: `M${x1} ${y1}C${middle} ${y1} ${middle} ${y2} ${x2} ${y2}v${h}C${middle} ${y2 + h} ${middle} ${y1 + h} ${x1} ${y1 + h}z`,
      },
    ]
  })
  // Everything upstream and downstream of the node in focus.
  const lit = new Set<number>()
  const alive = new Set<string>()
  if (over && "band" in over) {
    lit.add(over.band)
    if (bands[over.band]) alive.add(bands[over.band].from).add(bands[over.band].to)
  } else if (over) {
    const walk = (node: string, side: "from" | "to") => {
      alive.add(node)
      bands.forEach((band, i) => {
        if (band[side] !== node || lit.has(i)) return
        lit.add(i)
        walk(band[side === "from" ? "to" : "from"], side)
      })
    }
    walk(over.node, "from")
    walk(over.node, "to")
  }
  const name = (node: string) => nodes.find((n) => n.id === node)
  const tone = (node: string) => colors[name(node)?.tone ?? "blue"]
  const band = over && "band" in over ? bands[over.band] : undefined
  return (
    <div className={cn("w-full text-[13px]", className)} {...props}>
      <div ref={ref} className="overflow-x-auto p-px [scrollbar-width:thin]">
        {!nodes.length && <p className="grid h-40 place-items-center text-xs text-muted-foreground">Nothing to show yet</p>}
        <div
          className="relative mx-auto"
          style={{ width, height: nodes.length ? least : 0 }}
          role="group"
          aria-label={label}
          onPointerLeave={() => setOver(undefined)}
        >
          <svg aria-hidden viewBox={`0 0 ${width} ${least}`} className="absolute inset-0 size-full">
            {bands.map((item, i) => (
              <React.Fragment key={`${item.from} ${item.to}`}>
                <linearGradient id={`${id}${i}`} gradientUnits="userSpaceOnUse" x1={item.x1} x2={item.x2} y1="0" y2="0">
                  <stop offset="10%" stopColor={tone(item.from)} />
                  <stop offset="90%" stopColor={tone(item.to)} />
                </linearGradient>
                <path
                  d={item.d}
                  fill={`url(#${id}${i})`}
                  className="transition-opacity duration-200"
                  opacity={!over ? 0.26 : lit.has(i) ? 0.45 : 0.07}
                  onPointerMove={(event) => {
                    const area = event.currentTarget.ownerSVGElement!.getBoundingClientRect()
                    setOver({ band: i, x: ((event.clientX - area.left) / area.width) * 100, y: ((event.clientY - area.top) / area.height) * 100 })
                  }}
                />
              </React.Fragment>
            ))}
          </svg>
          {nodes.map((node) => {
            const at = place.get(node.id)
            if (!at) return null
            const into = links.filter((l) => l.to === node.id)
            return (
              <div
                key={node.id}
                role="img"
                tabIndex={0}
                aria-label={`${node.label}, ${node.detail ?? format(flow(node.id))}${into.length ? `. From ${into.map((l) => `${name(l.from)?.label} ${format(l.value)}`).join(", ")}` : ""}`}
                onPointerEnter={() => setOver({ node: node.id })}
                onFocus={() => setOver({ node: node.id })}
                onBlur={() => setOver(undefined)}
                className={cn(
                  "absolute flex overflow-hidden rounded-lg bg-card pr-2.5 pl-3 shadow-xs ring-1 ring-border outline-none transition-[opacity,box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-ring",
                  // The number goes under the name when the box is narrow and tall enough.
                  slim ? "flex-col justify-center pr-1.5 pl-2.5 text-[11px] leading-3.5" : box < 150 && at.h >= 48 ? "flex-col justify-center" : "items-center gap-2",
                  over && !alive.has(node.id) && "opacity-45"
                )}
                style={{ left: at.x, top: at.y, width: box, height: at.h }}
              >
                <span className={cn("absolute inset-y-0 left-0 w-1", tones[node.tone ?? "blue"].solid)} />
                <span className={cn("min-w-0 font-medium", slim ? "line-clamp-2" : "truncate", !slim && (box >= 150 || at.h < 48) && "flex-1")}>{node.label}</span>
                <span className="text-xs text-muted-foreground tabular-nums">{node.detail ?? format(flow(node.id))}</span>
              </div>
            )
          })}
          {band && over && "band" in over && (
            <ChartTip
              x={over.x}
              y={over.y}
              title={`${name(band.from)?.label} to ${name(band.to)?.label}`}
              rows={[
                { label: "Amount", value: format(band.value) },
                { label: `Share of ${name(band.from)?.label}`, value: `${Math.round((band.value / flow(band.from)) * 100)}%` },
              ]}
            />
          )}
        </div>
      </div>
    </div>
  )
}
