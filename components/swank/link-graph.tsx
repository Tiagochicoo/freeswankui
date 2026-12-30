"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type GraphNode = { id: string; label: string; /** Relative size, 1 is normal. */ weight?: number; color?: string }

function layout(nodes: GraphNode[], links: [string, string][]) {
  const points = nodes.map((node, i) => ({ id: node.id, x: 50 + Math.cos(i * 2.4) * (8 + i * 2.6), y: 50 + Math.sin(i * 2.4) * (8 + i * 2.6) }))
  const index = new Map(points.map((point, i) => [point.id, i]))
  for (let step = 0; step < 220; step++) {
    const cool = 1 - step / 220
    const moves = points.map((p) => ({ x: (50 - p.x) * 0.012, y: (50 - p.y) * 0.016 }))
    points.forEach((a, i) =>
      points.forEach((b, j) => {
        if (i === j) return
        const dx = a.x - b.x || 0.1
        const dy = a.y - b.y || 0.1
        const near = 34 / (dx * dx + dy * dy)
        moves[i].x += dx * near
        moves[i].y += dy * near
      })
    )
    for (const [from, to] of links) {
      const [i, j] = [index.get(from)!, index.get(to)!]
      const dx = points[j].x - points[i].x
      const dy = points[j].y - points[i].y
      const pull = (Math.hypot(dx, dy) - 17) * 0.006
      moves[i].x += dx * pull
      moves[i].y += dy * pull
      moves[j].x -= dx * pull
      moves[j].y -= dy * pull
    }
    points.forEach((p, i) => {
      p.x = Math.min(94, Math.max(6, p.x + Math.max(-3, Math.min(3, moves[i].x)) * cool))
      p.y = Math.min(92, Math.max(8, p.y + Math.max(-3, Math.min(3, moves[i].y)) * cool))
    })
  }
  return new Map(points.map((p) => [p.id, p]))
}

/** Positions are worked out once from the links, so the same data always gives the same picture. */
export function LinkGraph({
  label,
  nodes,
  links,
  selected,
  onSelect,
  className,
}: {
  label: string
  nodes: GraphNode[]
  /** Pairs of node ids. */ links: [string, string][]
  selected?: string
  onSelect?: (id: string) => void
  className?: string
}) {
  const [hover, setHover] = React.useState<string>()
  const at = React.useMemo(() => layout(nodes, links), [nodes, links])
  const focus = hover ?? selected
  const close = new Set(focus ? [focus, ...links.filter((link) => link.includes(focus)).flat()] : nodes.map((node) => node.id))
  return (
    <div role="group" aria-label={label} className={cn("relative aspect-[4/3] w-full text-[11px]", className)}>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        {links.map(([a, b]) => (
          <line
            key={a + b}
            x1={at.get(a)!.x}
            y1={at.get(a)!.y}
            x2={at.get(b)!.x}
            y2={at.get(b)!.y}
            vectorEffect="non-scaling-stroke"
            className={cn("transition-[stroke]", focus && (a === focus || b === focus) ? "stroke-blue-500" : "stroke-border")}
          />
        ))}
      </svg>
      {nodes.map((node) => {
        const size = 12 * (node.weight ?? 1) + 4
        return (
          <button
            key={node.id}
            type="button"
            aria-pressed={node.id === selected}
            onClick={() => onSelect?.(node.id)}
            onPointerEnter={() => setHover(node.id)}
            onPointerLeave={() => setHover(undefined)}
            onFocus={() => setHover(node.id)}
            onBlur={() => setHover(undefined)}
            className={cn(
              "group absolute flex -translate-1/2 flex-col items-center outline-none transition-opacity",
              !close.has(node.id) && "opacity-30"
            )}
            style={{ left: `${at.get(node.id)!.x}%`, top: `${at.get(node.id)!.y}%` }}
          >
            <span
              className="rounded-full ring-4 ring-background transition-transform group-hover:scale-110 group-focus-visible:ring-ring"
              style={{ width: size, height: size, background: node.color ?? "var(--color-blue-500)" }}
            />
            <span className="absolute top-full mt-1 rounded bg-background/80 px-1 font-medium whitespace-nowrap">{node.label}</span>
          </button>
        )
      })}
    </div>
  )
}
