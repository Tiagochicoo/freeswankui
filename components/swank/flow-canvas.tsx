"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"

import { type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type FlowNode = { id: string; x: number; y: number; width?: number; height?: number }
export type FlowEdge = {
  from: string
  to: string
  label?: React.ReactNode
  tone?: Tone
  dashed?: boolean
  /** A light runs along the line. */ live?: boolean
  /** "x" leaves from the side, "y" from the bottom. "rail" runs down the left side with a turn into each box, and "rail-end" down the right. Picked from the positions when left out. */ axis?: FlowAxis
}
export type FlowAxis = "x" | "y" | "rail" | "rail-end"
/** Other places for the boxes, for when the drawing would get too small to read. */
export type FlowCompact = {
  width: number
  height: number
  /** The place of each box, by id. */ at: Record<string, { x: number; y: number; width?: number; height?: number }>
  /** How lines run. */ axis?: FlowAxis | ((edge: FlowEdge) => FlowAxis | undefined)
}

export type FlowCanvasProps<Node extends FlowNode> = {
  label: string
  nodes: Node[]
  edges: FlowEdge[]
  renderNode: (node: Node) => React.ReactNode
  /** The drawing size in pixels. It scales down to fit narrow spaces. */
  width: number
  height: number
  /** A second layout for phones. Without it, a drawing that gets too small scrolls sideways. */
  compact?: FlowCompact
  /** Adds panning, zooming and a dotted background. */
  interactive?: boolean
  /** Lets people drag boxes. Called with the new position. */
  onMove?: (id: string, x: number, y: number) => void
  className?: string
}

/** Down one side, then a rounded turn into the side of the other box. */
function railPath(a: FlowNode, b: FlowNode, end: boolean) {
  const [top, low] = a.y <= b.y ? [a, b] : [b, a]
  const [tw, th, lw, lh] = [top.width ?? 160, top.height ?? 56, low.width ?? 160, low.height ?? 56]
  // The box that sticks out furthest carries the rail.
  const own = end ? top.x + tw >= low.x + lw : top.x <= low.x
  const [box, wide] = own ? [top, tw] : [low, lw]
  const x = end ? box.x + wide - Math.min(28, wide / 2) : box.x + Math.min(28, wide / 2)
  const [from, to] = [top.y + th, low.y]
  let points: [number, number][]
  if (own && x > low.x && x < low.x + lw) points = [[x, from], [x, to]]
  else if (own) points = [[x, from], [x, low.y + lh / 2], [end ? low.x + lw : low.x, low.y + lh / 2]]
  else points = [[end ? top.x + tw : top.x, top.y + th / 2], [x, top.y + th / 2], [x, to]]
  if (top !== a) points.reverse()
  const [p, turn, q] = points
  if (!q) return { path: `M${p[0]} ${p[1]} L${turn[0]} ${turn[1]}`, middle: [x, (from + to) / 2] as const }
  const near = ([px, py]: [number, number]) => {
    const far = Math.hypot(px - turn[0], py - turn[1])
    const r = Math.min(10, far) / (far || 1)
    return `${turn[0] + (px - turn[0]) * r} ${turn[1] + (py - turn[1]) * r}`
  }
  return { path: `M${p[0]} ${p[1]} L${near(p)} Q${turn[0]} ${turn[1]} ${near(q)} L${q[0]} ${q[1]}`, middle: turn }
}

export function flowPath(a: FlowNode, b: FlowNode, axis?: FlowAxis) {
  if (axis === "rail" || axis === "rail-end") return railPath(a, b, axis === "rail-end")
  const [aw, ah, bw, bh] = [a.width ?? 160, a.height ?? 56, b.width ?? 160, b.height ?? 56]
  const side = axis ?? (b.x >= a.x + aw || a.x >= b.x + bw ? "x" : "y")
  if (side === "x") {
    const forward = b.x >= a.x
    const [x1, y1, x2, y2] = [a.x + (forward ? aw : 0), a.y + ah / 2, b.x + (forward ? 0 : bw), b.y + bh / 2]
    const bend = Math.max(24, Math.abs(x2 - x1) / 2) * (forward ? 1 : -1)
    return { path: `M${x1} ${y1} C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`, middle: [(x1 + x2) / 2, (y1 + y2) / 2] as const }
  }
  const down = b.y >= a.y
  const [x1, y1, x2, y2] = [a.x + aw / 2, a.y + (down ? ah : 0), b.x + bw / 2, b.y + (down ? 0 : bh)]
  const bend = Math.max(16, Math.abs(y2 - y1) / 2) * (down ? 1 : -1)
  return { path: `M${x1} ${y1} C${x1} ${y1 + bend} ${x2} ${y2 - bend} ${x2} ${y2}`, middle: [(x1 + x2) / 2, (y1 + y2) / 2] as const }
}

/** Drawings never get smaller than this, so their text stays readable. */
const smallest = 0.72

export function FlowCanvas<Node extends FlowNode>({
  label,
  nodes: wideNodes,
  edges,
  renderNode,
  width: wideWidth,
  height: wideHeight,
  compact,
  interactive,
  onMove,
  className,
}: FlowCanvasProps<Node>) {
  const box = React.useRef<HTMLDivElement>(null)
  const [space, setSpace] = React.useState<{ width: number; height: number }>()
  const [zoom, setZoom] = React.useState(1)
  const [pan, setPan] = React.useState({ x: 0, y: 0 })
  React.useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSpace({ width: entry.contentRect.width, height: entry.contentRect.height }))
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])
  const tight = !interactive && space !== undefined && space.width < wideWidth * smallest
  const small = tight ? compact : undefined
  const { width, height } = small ?? { width: wideWidth, height: wideHeight }
  const nodes = small ? wideNodes.map((node) => ({ ...node, ...small.at[node.id] })) : wideNodes
  const scrolls = tight && !small
  const fit = scrolls ? smallest : space ? Math.min(1, space.width / width, interactive ? space.height / height : 1) : 1
  const scale = fit * zoom
  const find = new Map(nodes.map((node) => [node.id, node]))
  const lines = edges.flatMap((edge) => {
    const [a, b] = [find.get(edge.from), find.get(edge.to)]
    return a && b ? [{ ...edge, ...flowPath(a, b, small ? (typeof small.axis === "function" ? small.axis(edge) : small.axis) : edge.axis) }] : []
  })
  // Lines can share a stretch, so the lively ones go on top.
  const order = (line: FlowEdge) => (line.live ? 2 : line.dashed ? 0 : 1)
  const stacked = lines.toSorted((a, b) => order(a) - order(b))
  const nudge = (event: React.KeyboardEvent, node: Node) => {
    const moves: Record<string, [number, number]> = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }
    if (!onMove || !event.altKey || !moves[event.key]) return
    event.preventDefault()
    onMove(node.id, node.x + moves[event.key][0], node.y + moves[event.key][1])
  }
  return (
    <div
      ref={box}
      role="group"
      aria-label={label}
      onPointerDown={(event) =>
        interactive && !(event.target as HTMLElement).closest("[data-node], button") && event.currentTarget.setPointerCapture(event.pointerId)
      }
      onPointerMove={(event) => {
        if (interactive && event.currentTarget.hasPointerCapture(event.pointerId))
          setPan((old) => ({ x: old.x + event.movementX, y: old.y + event.movementY }))
      }}
      className={cn(
        "relative w-full text-[13px]",
        // Room at the edges, so the ring and shadow of a box are not cut off.
        scrolls && "-my-3 overflow-x-auto overscroll-x-contain py-3 [scrollbar-width:none] [mask-image:linear-gradient(90deg,transparent,#000_12px,#000_calc(100%-32px),transparent)]",
        interactive &&
          "h-96 overflow-hidden cursor-grab touch-none bg-[radial-gradient(circle,var(--border)_1px,transparent_1px)] bg-[size:20px_20px] active:cursor-grabbing",
        className
      )}
      tabIndex={scrolls ? 0 : undefined}
      style={interactive ? { backgroundPosition: `calc(50% + ${pan.x}px) ${pan.y}px` } : { height: height * fit + (scrolls ? 24 : 0), visibility: space ? undefined : "hidden" }}
    >
      {scrolls && <div aria-hidden style={{ width: width * fit + 32, height: 1 }} />}
      <div
        className={cn("absolute origin-top-left", scrolls ? "top-3 left-3" : "top-0 left-1/2")}
        style={{ width, height, transform: scrolls ? `scale(${scale})` : `translate(${pan.x - (width * scale) / 2}px, ${pan.y + (interactive && space ? Math.max(0, (space.height - height * fit) / 2) : 0)}px) scale(${scale})` }}
      >
        <svg aria-hidden width={width} height={height} fill="none" className="pointer-events-none absolute inset-0 overflow-visible">
          {stacked.map((line) => (
            <g key={`${line.from}-${line.to}`}>
              <path
                d={line.path}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray={line.dashed ? "4 4" : undefined}
                className={cn("transition-[stroke]", line.tone && line.tone !== "gray" ? tones[line.tone].stroke : "[stroke:color-mix(in_oklab,var(--foreground)_30%,var(--background))]")}
              />
              {line.live && (
                <circle r="3" className="fill-brand-500 motion-reduce:hidden">
                  <animateMotion dur="1.800s" repeatCount="indefinite" path={line.path} />
                </circle>
              )}
            </g>
          ))}
        </svg>
        {lines.map(
          (line, i) =>
            line.label && (
              <span
                key={i}
                className="absolute z-10 -translate-1/2 rounded-md bg-background px-1.5 text-[11px] whitespace-nowrap text-muted-foreground"
                style={{ left: line.middle[0], top: line.middle[1] }}
              >
                {line.label}
              </span>
            )
        )}
        {nodes.map((node) => (
          <div
            key={node.id}
            data-node
            onKeyDown={(event) => nudge(event, node)}
            onPointerDown={(event) =>
              onMove && !(event.target as HTMLElement).closest("input, textarea") && event.currentTarget.setPointerCapture(event.pointerId)
            }
            onPointerMove={(event) =>
              event.currentTarget.hasPointerCapture(event.pointerId) &&
              onMove?.(node.id, node.x + event.movementX / scale, node.y + event.movementY / scale)
            }
            className={cn("absolute", onMove && "cursor-move touch-none select-none")}
            style={{ left: node.x, top: node.y, width: node.width ?? 160, minHeight: node.height ?? 56 }}
          >
            {renderNode(node)}
          </div>
        ))}
      </div>
      {interactive && (
        <div className="absolute right-3 bottom-3 flex rounded-xl bg-popover p-0.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_1px_2px_rgb(0_0_0/0.08),0_8px_20px_-8px_rgb(0_0_0/0.22)] ring-1 ring-border">
          <SwankButton variant="ghost" size="icon-sm" aria-label="Zoom out" onClick={() => setZoom(Math.max(0.4, zoom - 0.2))}>
            <Minus />
          </SwankButton>
          <SwankButton
            variant="ghost"
            size="sm"
            aria-label="Reset view"
            className="w-12 tabular-nums"
            onClick={() => {
              setZoom(1)
              setPan({ x: 0, y: 0 })
            }}
          >
            {Math.round(zoom * 100)}%
          </SwankButton>
          <SwankButton variant="ghost" size="icon-sm" aria-label="Zoom in" onClick={() => setZoom(Math.min(2, zoom + 0.2))}>
            <Plus />
          </SwankButton>
        </div>
      )}
    </div>
  )
}

/** A plain box for the canvas. */
export function FlowBox({
  icon,
  title,
  detail,
  tone,
  active,
  className,
  children,
}: {
  icon?: React.ReactNode
  title: React.ReactNode
  detail?: React.ReactNode
  tone?: Tone
  active?: boolean
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex h-full min-h-[inherit] flex-col justify-center rounded-xl bg-card px-3 py-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.07),0_1px_2px_rgb(0_0_0/0.05),0_5px_12px_-7px_rgb(0_0_0/0.15)] ring-1 ring-border transition-shadow",
        active && "ring-2 ring-brand-500",
        className
      )}
    >
      <div className="flex items-center gap-2 [&_svg]:size-3.5 [&_svg]:shrink-0">
        {icon && <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-md", tones[tone ?? "gray"].soft)}>{icon}</span>}
        <span className="min-w-0">
          <span className="block truncate leading-4 font-medium">{title}</span>
          {detail && <span className="block truncate text-xs text-muted-foreground">{detail}</span>}
        </span>
      </div>
      {children}
    </div>
  )
}
