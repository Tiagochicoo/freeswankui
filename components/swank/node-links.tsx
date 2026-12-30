"use client"

import * as React from "react"
import { Plus, Scissors } from "lucide-react"

import { type Tone, tones } from "@/components/swank/badge"
import { type CanvasRect, useCanvasDrag } from "@/components/swank/canvas-object"
import { cn } from "@/lib/utils"

export type NodePort = {
  id: string
  /** Shown beside the port. */
  label?: string
  tone?: Tone
  /** Distance from the top of the node, or from its left side when the flow runs down. Ports are spread evenly when left out. */
  at?: number
}
export type LinkedNode = CanvasRect & {
  id: string
  /** The name for screen readers. */ label: string
  /** One port when left out. Pass an empty list for none. */ inputs?: NodePort[]
  /** One port when left out. Pass an empty list for none. */ outputs?: NodePort[]
}
export type NodeEnds = { from: string; fromPort: string; to: string; toPort: string }
export type NodeLink = {
  id: string
  from: string
  /** "out" when left out. */ fromPort?: string
  to: string
  /** "in" when left out. */ toPort?: string
  label?: React.ReactNode
  tone?: Tone
  dashed?: boolean
  /** A light runs along the line. */ live?: boolean
}

export type NodeLinksProps = {
  nodes: LinkedNode[]
  links: NodeLink[]
  /** Called when someone joins two ports. Leave out for lines that can't be changed. */
  onConnect?: (ends: NodeEnds) => void
  onRemove?: (id: string) => void
  /** Adds a plus button to every line, for putting a step in between. The spot is in canvas pixels. */
  onInsert?: (id: string, x: number, y: number) => void
  /** Called when a line is dropped on empty space, for adding a new step there. */
  onDrop?: (from: { node: string; port: string; side: "in" | "out" }, x: number, y: number) => void
  direction?: "right" | "down"
  /** The zoom of the canvas around it, so ports are as easy to hit when zoomed out. */
  zoom?: number
  /** The nodes. They sit above the lines and below the ports. */
  children?: React.ReactNode
}

type Port = NodePort & { key: string; node: string; nodeLabel: string; side: "in" | "out"; x: number; y: number }

function portsOf(node: LinkedNode, down: boolean): Port[] {
  return (["in", "out"] as const).flatMap((side) => {
    const list = (side === "in" ? node.inputs : node.outputs) ?? [{ id: side }]
    return list.map((port, i) => {
      const at = port.at ?? ((down ? node.width : node.height) * (i + 1)) / (list.length + 1)
      const far = side === "out" ? (down ? node.height : node.width) : 0
      return {
        ...port,
        key: `${node.id}/${side}/${port.id}`,
        node: node.id,
        nodeLabel: node.label,
        side,
        x: node.x + (down ? at : far),
        y: node.y + (down ? far : at),
      }
    })
  })
}

type Point = { x: number; y: number }

/** A curve that leaves and arrives straight, also when the target is behind. */
export function linkPath(a: Point, b: Point, down = false) {
  const ahead = down ? b.y - a.y : b.x - a.x
  const bend = ahead >= 0 ? Math.max(28, ahead / 2) : Math.min(180, 60 - ahead / 2)
  return down
    ? `M${a.x} ${a.y} C${a.x} ${a.y + bend} ${b.x} ${b.y - bend} ${b.x} ${b.y}`
    : `M${a.x} ${a.y} C${a.x + bend} ${a.y} ${b.x - bend} ${b.y} ${b.x} ${b.y}`
}

function PortButton({
  port,
  linked,
  picking,
  active,
  down,
  zoom,
  onStart,
  onDrag,
  onEnd,
  onPress,
  onCancel,
}: {
  port: Port
  linked: boolean
  /** Another port is waiting for a partner, and this one fits. */ picking: boolean
  active: boolean
  down: boolean
  zoom: number
  onStart: () => void
  onDrag: (dx: number, dy: number) => void
  onEnd: () => void
  onPress: () => void
  onCancel: () => void
}) {
  const moving = React.useRef(false)
  const size = Math.min(2, Math.max(1, 0.8 / zoom))
  const drag = useCanvasDrag({
    ownScale: size,
    onMove: (dx, dy) => {
      if (!moving.current) onStart()
      moving.current = true
      onDrag(dx, dy)
    },
    onEnd: (moved, event) => {
      moving.current = false
      if (event.type === "pointercancel") onCancel()
      else if (moved) onEnd()
      else onPress()
    },
  })
  return (
    <button
      type="button"
      aria-label={`${port.side === "in" ? "Input" : "Output"}${port.label ? ` ${port.label}` : ""} of ${port.nodeLabel}`}
      aria-pressed={active}
      {...drag}
      onClick={(event) => event.detail === 0 && onPress()}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        event.stopPropagation()
        onCancel()
      }}
      className="group pointer-events-auto absolute flex size-7 cursor-crosshair touch-none items-center justify-center outline-none"
      style={{ transform: `translate(${port.x}px, ${port.y}px) scale(${size}) translate(-50%, -50%)`, transformOrigin: "0 0" }}
    >
      <span
        className={cn(
          "size-2.5 rounded-full bg-background ring-[1.5px] ring-foreground/35 transition-[scale,background-color,box-shadow] duration-150 group-hover:scale-140 group-hover:bg-blue-500 group-hover:ring-blue-500 group-focus-visible:scale-140 group-focus-visible:ring-3 group-focus-visible:ring-blue-500 motion-reduce:transition-none",
          linked && (port.tone ? tones[port.tone].solid : "bg-neutral-400 dark:bg-neutral-500"),
          linked && "ring-background",
          picking && "scale-140 bg-blue-500/25 ring-blue-500",
          active && "scale-140 bg-blue-500 ring-blue-500"
        )}
      />
      {port.label && (
        <span
          className={cn(
            "pointer-events-none absolute text-[11px] leading-4 whitespace-nowrap text-muted-foreground",
            down ? (port.side === "out" ? "bottom-5.5" : "top-5.5") : port.side === "out" ? "right-5.5" : "left-5.5"
          )}
        >
          {port.label}
        </span>
      )}
    </button>
  )
}

export function NodeLinks({ nodes, links, onConnect, onRemove, onInsert, onDrop, direction = "right", zoom = 1, children }: NodeLinksProps) {
  const down = direction === "down"
  const [hot, setHot] = React.useState<string>()
  const [draft, setDraft] = React.useState<{ from: Port; x: number; y: number; to?: Port; picking?: boolean } | null>(null)
  const ports = nodes.flatMap((node) => portsOf(node, down))
  const find = new Map(ports.map((port) => [port.key, port]))
  const lines = links.flatMap((link) => {
    const a = find.get(`${link.from}/out/${link.fromPort ?? "out"}`)
    const b = find.get(`${link.to}/in/${link.toPort ?? "in"}`)
    return a && b ? [{ ...link, a, b, path: linkPath(a, b, down) }] : []
  })
  const linked = new Set(lines.flatMap((line) => [line.a.key, line.b.key]))
  const ends = (one: Port, other: Port): NodeEnds => {
    const [a, b] = one.side === "out" ? [one, other] : [other, one]
    return { from: a.node, fromPort: a.id, to: b.node, toPort: b.id }
  }
  const fits = (one: Port, other: Port) =>
    one.node !== other.node &&
    one.side !== other.side &&
    !lines.some((line) => [line.a.key, line.b.key].includes(one.key) && [line.a.key, line.b.key].includes(other.key))
  const near = (from: Port, x: number, y: number) =>
    ports
      .filter((port) => fits(from, port))
      .map((port) => ({ port, far: Math.hypot(port.x - x, port.y - y) }))
      .filter(({ far }) => far < 30 / Math.min(1, zoom))
      .sort((a, b) => a.far - b.far)[0]?.port

  const press = (port: Port) => {
    if (!onConnect) return
    if (draft?.picking && fits(draft.from, port)) {
      onConnect(ends(draft.from, port))
      setDraft(null)
    } else setDraft(draft?.from.key === port.key ? null : { from: port, x: port.x, y: port.y, picking: true })
  }
  const finish = () => {
    if (draft?.to) onConnect?.(ends(draft.from, draft.to))
    else if (draft) onDrop?.({ node: draft.from.node, port: draft.from.id, side: draft.from.side }, Math.round(draft.x), Math.round(draft.y))
    setDraft(null)
  }
  const tip = draft && (draft.to ?? draft)
  return (
    <div className="absolute top-0 left-0 text-[13px]">
      <svg aria-hidden width="1" height="1" fill="none" className="pointer-events-none absolute top-0 left-0 overflow-visible">
        {lines.map((line) => (
          <g key={line.id}>
            <path
              d={line.path}
              strokeWidth={hot === line.id ? 2.5 : 1.75}
              strokeLinecap="round"
              strokeDasharray={line.dashed ? "2 6" : undefined}
              className={cn(
                "transition-[stroke]",
                hot === line.id ? "stroke-blue-500" : line.tone ? tones[line.tone].stroke : "stroke-foreground/25"
              )}
            />
            {line.live && (
              <circle r="3.5" className="fill-blue-500 motion-reduce:hidden">
                <animateMotion dur="1.800s" repeatCount="indefinite" path={line.path} />
              </circle>
            )}
            {(onRemove || onInsert) && (
              <path
                d={line.path}
                strokeWidth={20 / Math.min(1, zoom)}
                className="pointer-events-auto stroke-transparent"
                onPointerEnter={() => setHot(line.id)}
                onPointerLeave={() => setHot(undefined)}
              />
            )}
          </g>
        ))}
        {draft && tip && !draft.picking && (
          <path
            d={draft.from.side === "out" ? linkPath(draft.from, tip, down) : linkPath(tip, draft.from, down)}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={draft.to ? undefined : "2 6"}
            className="stroke-blue-500"
          />
        )}
      </svg>
      {children}
      <div className="pointer-events-none absolute top-0 left-0 z-10">
        {lines.map((line) => {
          const [x, y] = [(line.a.x + line.b.x) / 2, (line.a.y + line.b.y) / 2]
          const button =
            "flex size-6 items-center justify-center text-muted-foreground outline-none first:rounded-l-full last:rounded-r-full hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground [&_svg]:size-3.5"
          return (
            <div
              key={line.id}
              onPointerEnter={() => setHot(line.id)}
              onPointerLeave={() => setHot(undefined)}
              onFocus={() => setHot(line.id)}
              onBlur={() => setHot(undefined)}
              onKeyDown={(event) => {
                if (!onRemove || (event.key !== "Delete" && event.key !== "Backspace")) return
                event.preventDefault()
                event.stopPropagation()
                onRemove(line.id)
              }}
              className="absolute flex items-center gap-1"
              style={{ transform: `translate(${x}px, ${y}px) translate(-50%, -50%)` }}
            >
              {line.label && (
                <span
                  className={cn(
                    "rounded-full bg-background px-2 text-[11px] leading-5 font-medium whitespace-nowrap ring-1 ring-border",
                    line.tone ? tones[line.tone].text : "text-muted-foreground"
                  )}
                >
                  {line.label}
                </span>
              )}
              {(onInsert || onRemove) && (
                <span
                  className={cn(
                    "flex rounded-full bg-popover opacity-0 shadow-sm ring-1 ring-border transition-opacity duration-150 focus-within:opacity-100 motion-reduce:transition-none",
                    line.label && "absolute left-full ml-1",
                    hot === line.id && !draft && "pointer-events-auto opacity-100"
                  )}
                >
                  {onInsert && (
                    <button
                      type="button"
                      aria-label={`Add a step between ${line.a.nodeLabel} and ${line.b.nodeLabel}`}
                      onClick={() => onInsert(line.id, Math.round(x), Math.round(y))}
                      className={button}
                    >
                      <Plus />
                    </button>
                  )}
                  {onRemove && (
                    <button
                      type="button"
                      aria-label={`Remove the line from ${line.a.nodeLabel} to ${line.b.nodeLabel}`}
                      onClick={() => onRemove(line.id)}
                      className={button}
                    >
                      <Scissors />
                    </button>
                  )}
                </span>
              )}
            </div>
          )
        })}
        {ports.map((port) =>
          onConnect ? (
            <PortButton
              key={port.key}
              port={port}
              linked={linked.has(port.key)}
              picking={Boolean(draft && fits(draft.from, port))}
              active={draft?.from.key === port.key || draft?.to?.key === port.key}
              down={down}
              zoom={zoom}
              onStart={() => setDraft({ from: port, x: port.x, y: port.y })}
              onDrag={(dx, dy) => setDraft({ from: port, x: port.x + dx, y: port.y + dy, to: near(port, port.x + dx, port.y + dy) })}
              onEnd={finish}
              onPress={() => press(port)}
              onCancel={() => setDraft(null)}
            />
          ) : (
            linked.has(port.key) && (
              <span
                key={port.key}
                aria-hidden
                className={cn("absolute size-2.5 rounded-full ring-2 ring-background", port.tone ? tones[port.tone].solid : "bg-muted-foreground")}
                style={{ transform: `translate(${port.x}px, ${port.y}px) translate(-50%, -50%)` }}
              />
            )
          )
        )}
      </div>
      <span role="status" className="sr-only">
        {draft?.picking ? `Pick ${draft.from.side === "out" ? "an input" : "an output"} to finish the line, or press Escape` : ""}
      </span>
    </div>
  )
}
