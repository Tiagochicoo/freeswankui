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
  /** "x" leaves from the side, "y" from the bottom. Picked from the positions when left out. */ axis?: "x" | "y"
}

export type FlowCanvasProps<Node extends FlowNode> = {
  label: string
  nodes: Node[]
  edges: FlowEdge[]
  renderNode: (node: Node) => React.ReactNode
  /** The drawing size in pixels. It scales down to fit narrow spaces. */
  width: number
  height: number
  /** Adds panning, zooming and a dotted background. */
  interactive?: boolean
  /** Lets people drag boxes. Called with the new position. */
  onMove?: (id: string, x: number, y: number) => void
  className?: string
}

export function flowPath(a: FlowNode, b: FlowNode, axis?: "x" | "y") {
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

export function FlowCanvas<Node extends FlowNode>({
  label,
  nodes,
  edges,
  renderNode,
  width,
  height,
  interactive,
  onMove,
  className,
}: FlowCanvasProps<Node>) {
  const box = React.useRef<HTMLDivElement>(null)
  const [fit, setFit] = React.useState(1)
  const [zoom, setZoom] = React.useState(1)
  const [pan, setPan] = React.useState({ x: 0, y: 0 })
  React.useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setFit(Math.min(1, entry.contentRect.width / width, interactive ? entry.contentRect.height / height : 1))
    )
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [width, height, interactive])
  const scale = fit * zoom
  const find = new Map(nodes.map((node) => [node.id, node]))
  const lines = edges.flatMap((edge) => {
    const [a, b] = [find.get(edge.from), find.get(edge.to)]
    return a && b ? [{ ...edge, ...flowPath(a, b, edge.axis) }] : []
  })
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
        "relative w-full overflow-hidden text-[13px]",
        interactive &&
          "h-96 cursor-grab touch-none bg-[radial-gradient(circle,var(--border)_1px,transparent_1px)] bg-[size:20px_20px] active:cursor-grabbing",
        className
      )}
      style={interactive ? undefined : { height: height * fit }}
    >
      <div
        className="absolute top-0 left-1/2 origin-top-left"
        style={{ width, height, transform: `translate(${pan.x - (width * scale) / 2}px, ${pan.y}px) scale(${scale})` }}
      >
        <svg aria-hidden width={width} height={height} fill="none" className="pointer-events-none absolute inset-0 overflow-visible">
          {lines.map((line, i) => (
            <g key={i}>
              <path
                d={line.path}
                strokeWidth="1.5"
                strokeDasharray={line.dashed ? "4 4" : undefined}
                className={cn("transition-[stroke]", line.tone ? tones[line.tone].stroke : "stroke-foreground/20")}
              />
              {line.live && (
                <circle r="3" className="fill-blue-500 motion-reduce:hidden">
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
        <div className="absolute right-3 bottom-3 flex rounded-lg bg-background p-0.5 shadow-sm ring-1 ring-border">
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
        "flex h-full min-h-[inherit] flex-col justify-center rounded-xl bg-card px-3 py-2 shadow-xs ring-1 ring-border transition-shadow",
        active && "ring-2 ring-blue-500",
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
