"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type GraphNode = {
  id: string
  label: string
  /** Relative size, 1 is normal. */
  weight?: number
  color?: string
  /** Shown in the readout, such as a number of visits. */
  detail?: string
}

const size = (node: GraphNode) => 10 * (node.weight ?? 1) + 4

/** Works in a box of 160 by 120, about a third of the pixels it gets on a page. */
function layout(nodes: GraphNode[], links: [string, string][]) {
  const points = nodes.map((node, i) => ({
    id: node.id,
    x: 80 + Math.cos(i * 2.4) * (10 + i * 4),
    y: 60 + Math.sin(i * 2.4) * (10 + i * 3),
    // Half the room a dot needs with the name under it.
    w: Math.max(size(node), node.label.length * 6.2) / 6 + 2,
    h: size(node) / 6 + 5,
  }))
  const index = new Map(points.map((point, i) => [point.id, i]))
  const pairs = links.flatMap(([from, to]) => (index.has(from) && index.has(to) ? [[index.get(from)!, index.get(to)!]] : []))
  for (let step = 0; step < 320; step++) {
    const cool = 1 - step / 320
    const moves = points.map((p) => ({ x: (80 - p.x) * 0.01, y: (60 - p.y) * 0.016 }))
    points.forEach((a, i) =>
      points.forEach((b, j) => {
        if (i === j) return
        const dx = a.x - b.x || 0.1
        const dy = a.y - b.y || 0.1
        const near = 70 / (dx * dx + dy * dy)
        moves[i].x += dx * near
        moves[i].y += dy * near
      })
    )
    for (const [i, j] of pairs) {
      const dx = points[j].x - points[i].x
      const dy = points[j].y - points[i].y
      const pull = (Math.hypot(dx, dy) - 26) * 0.006
      moves[i].x += dx * pull
      moves[i].y += dy * pull
      moves[j].x -= dx * pull
      moves[j].y -= dy * pull
    }
    points.forEach((p, i) => {
      p.x += Math.max(-4, Math.min(4, moves[i].x)) * cool
      p.y += Math.max(-4, Math.min(4, moves[i].y)) * cool
    })
  }
  // Stretch to fill the box, then push names apart until none touch.
  const fit = (key: "x" | "y", room: number, half: "w" | "h") => {
    const low = Math.min(...points.map((p) => p[key] - p[half]))
    const high = Math.max(...points.map((p) => p[key] + p[half]))
    const scale = high > low ? Math.min(1.6, (room - 4) / (high - low)) : 1
    points.forEach((p) => (p[key] = room / 2 + (p[key] - (low + high) / 2) * scale))
  }
  fit("x", 160, "w")
  fit("y", 118, "h")
  for (let step = 0; step < 60; step++)
    points.forEach((a, i) =>
      points.slice(i + 1).forEach((b) => {
        const over = { x: a.w + b.w - Math.abs(a.x - b.x), y: a.h + b.h - Math.abs(a.y - b.y) }
        if (over.x <= 0 || over.y <= 0) return
        const key = over.x < over.y ? "x" : "y"
        const push = (over[key] / 2) * (a[key] < b[key] ? -1 : 1)
        a[key] += push
        b[key] -= push
      })
    )
  return new Map(
    points.map((p) => [p.id, { x: Math.min(160 - p.w, Math.max(p.w, p.x)) / 1.6, y: Math.min(118 - p.h, Math.max(p.h - 1, p.y)) / 1.2 }])
  )
}

export type LinkGraphProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
  label: string
  nodes: GraphNode[]
  /** Pairs of node ids. */
  links: [string, string][]
  selected?: string
  onSelect?: (id: string) => void
}

/** Positions come from the links alone, so the same data always gives the same picture. Drag a dot to move it, or use the arrow keys to walk between dots. */
export function LinkGraph({ label, nodes, links, selected, onSelect, className, ...props }: LinkGraphProps) {
  const box = React.useRef<HTMLDivElement>(null)
  const [hover, setHover] = React.useState<string>()
  const [moved, setMoved] = React.useState<Record<string, { x: number; y: number }>>({})
  const drag = React.useRef<{ id: string; x: number; y: number; far: boolean }>(undefined)
  const places = React.useMemo(() => layout(nodes, links), [nodes, links])
  const at = (id: string) => moved[id] ?? places.get(id)
  const focus = hover ?? selected
  const near = (id: string) => links.filter((link) => link.includes(id))
  const close = new Set(focus ? [focus, ...near(focus).flat()] : nodes.map((node) => node.id))
  const shown = nodes.find((node) => node.id === hover)
  const walk = (event: React.KeyboardEvent, id: string) => {
    const way = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[event.key]
    if (!way) return
    event.preventDefault()
    const from = at(id)!
    const next = nodes
      .filter((node) => node.id !== id)
      .map((node) => {
        const [dx, dy] = [at(node.id)!.x - from.x, at(node.id)!.y - from.y]
        const ahead = dx * way[0] + dy * way[1]
        return { id: node.id, ahead, cost: ahead + 2 * Math.abs(dx * way[1] + dy * way[0]) }
      })
      .filter((node) => node.ahead > 0)
      .sort((a, b) => a.cost - b.cost)[0]
    if (next) box.current?.querySelector<HTMLElement>(`[data-node="${CSS.escape(next.id)}"]`)?.focus()
  }
  if (!nodes.length)
    return <div className={cn("grid aspect-[4/3] w-full place-items-center text-xs text-muted-foreground", className)}>No links yet</div>
  return (
    <div role="group" aria-label={label} className={cn("relative aspect-[4/3] w-full text-[11px] select-none", className)} {...props}>
      {/* Keeps room for the names under the lowest dots. */}
      <div ref={box} className="absolute inset-x-1 top-1 bottom-6">
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          {links.map(([a, b]) => {
            const [from, to] = [at(a), at(b)]
            const on = focus !== undefined && (a === focus || b === focus)
            return (
              from &&
              to && (
                <line
                  key={`${a} ${b}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  strokeWidth={on ? 1.75 : 1}
                  vectorEffect="non-scaling-stroke"
                  className={cn(
                    "transition-[stroke,opacity] duration-200",
                    on ? "stroke-blue-500" : "stroke-foreground/18",
                    focus && !on && "opacity-40"
                  )}
                />
              )
            )
          })}
        </svg>
        {nodes.map((node) => {
          const wide = size(node)
          const spot = at(node.id)!
          return (
            <button
              key={node.id}
              type="button"
              data-node={node.id}
              aria-pressed={onSelect ? node.id === selected : undefined}
              aria-label={`${node.label}, ${near(node.id).length} ${near(node.id).length === 1 ? "link" : "links"}${node.detail ? `, ${node.detail}` : ""}`}
              onClick={() => !drag.current?.far && onSelect?.(node.id)}
              onKeyDown={(event) => walk(event, node.id)}
              onPointerDown={(event) => {
                drag.current = { id: node.id, x: event.clientX, y: event.clientY, far: false }
                event.currentTarget.setPointerCapture(event.pointerId)
              }}
              onPointerMove={(event) => {
                const start = drag.current
                if (!start || !event.buttons) return
                if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 4) start.far = true
                if (!start.far || !box.current) return
                const area = box.current.getBoundingClientRect()
                const keep = (n: number) => Math.max(3, Math.min(95, n))
                setMoved((old) => ({
                  ...old,
                  [node.id]: { x: keep(((event.clientX - area.left) / area.width) * 100), y: keep(((event.clientY - area.top) / area.height) * 100) },
                }))
              }}
              onPointerEnter={() => setHover(node.id)}
              onPointerLeave={() => setHover(undefined)}
              onFocus={() => setHover(node.id)}
              onBlur={() => setHover(undefined)}
              className={cn(
                "group absolute flex size-8 -translate-1/2 touch-none items-center justify-center outline-none transition-opacity duration-200",
                onSelect ? "cursor-pointer" : "cursor-grab active:cursor-grabbing",
                !close.has(node.id) && "opacity-30",
                hover === node.id && "z-10"
              )}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            >
              <span
                className={cn(
                  "shrink-0 rounded-full shadow-[inset_0_1px_1px_rgb(255_255_255/0.45),inset_0_-2px_3px_rgb(0_0_0/0.12),0_1px_2px_rgb(0_0_0/0.25)] outline-2 outline-offset-2 outline-transparent transition-[scale,outline-color] duration-200 group-hover:scale-115 group-focus-visible:outline-ring motion-reduce:transition-none",
                  node.id === selected && "outline-foreground/70"
                )}
                style={{ width: wide, height: wide, background: node.color ?? "var(--color-blue-500)" }}
              />
              <span
                className={cn(
                  "pointer-events-none absolute rounded bg-card/85 px-1 leading-4 whitespace-nowrap",
                  (node.weight ?? 1) > 1 || node.id === hover || node.id === selected ? "font-medium text-foreground" : "text-muted-foreground"
                )}
                style={{ top: 16 + wide / 2 + 3 }}
              >
                {node.label}
              </span>
            </button>
          )
        })}
      </div>
      {/* In the corner away from the dot, so it never covers the names around it. */}
      {shown && (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute z-20 flex max-w-52 flex-col rounded-lg bg-popover px-2.5 py-2 text-xs text-popover-foreground shadow-[0_8px_24px_-6px_rgb(0_0_0/0.18)] ring-1 ring-foreground/10",
            at(shown.id)!.y > 50 ? "top-2" : "bottom-2",
            at(shown.id)!.x > 50 ? "left-2" : "right-2"
          )}
        >
          <span className="truncate font-medium">{shown.label}</span>
          <span className="text-muted-foreground tabular-nums">
            {near(shown.id).length} {near(shown.id).length === 1 ? "link" : "links"}
            {shown.detail && `, ${shown.detail}`}
          </span>
        </div>
      )}
    </div>
  )
}
