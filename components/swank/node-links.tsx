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

const toneFill: Record<Tone, string> = {
  gray: "fill-foreground/45",
  blue: "fill-brand-500",
  green: "fill-emerald-500",
  amber: "fill-amber-500",
  red: "fill-red-500",
  violet: "fill-violet-500",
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
  const tint = port.tone && port.tone !== "gray" ? tones[port.tone].stroke : "stroke-foreground/45"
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
      className="group pointer-events-auto absolute flex size-8 cursor-crosshair pointer-coarse:size-11 touch-none items-center justify-center outline-none"
      style={{ transform: `translate(${port.x}px, ${port.y}px) scale(${size}) translate(-50%, -50%)`, transformOrigin: "0 0" }}
    >
      {/* An open port is a ring. A joined one has a solid middle, like a plug in a socket. */}
      <svg
        aria-hidden
        viewBox="0 0 14 14"
        className={cn(
          "size-3.5 overflow-visible drop-shadow-[0_1px_1px_rgb(0_0_0/0.15)] transition-[scale] duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:scale-130 group-focus-visible:scale-130 motion-reduce:transition-none",
          (picking || active) && "scale-130"
        )}
      >
        {(picking || active) && <circle cx="7" cy="7" r="9.5" className={cn("fill-brand-500/18", picking && "animate-pulse motion-reduce:animate-none")} />}
        <circle
          cx="7"
          cy="7"
          r="5"
          strokeWidth="1.5"
          className={cn(
            "fill-card transition-[stroke] group-hover:stroke-brand-500 group-focus-visible:stroke-brand-500 group-focus-visible:stroke-[2.5]",
            picking || active ? "stroke-brand-500" : tint
          )}
        />
        <circle
          cx="7"
          cy="7"
          r={linked || active ? 2.5 : 0}
          strokeWidth="0"
          className={cn("transition-[r] duration-200 group-hover:fill-brand-500", active ? "fill-brand-500" : port.tone ? toneFill[port.tone] : "fill-foreground/55")}
        />
      </svg>
      {port.label && (
        <span
          className={cn(
            "pointer-events-none absolute text-[11px] leading-4 whitespace-nowrap text-muted-foreground",
            down ? (port.side === "out" ? "bottom-6" : "top-6") : port.side === "out" ? "right-6 origin-right" : "left-6 origin-left"
          )}
          // The port grows when zoomed out, but its name keeps to the size of the card.
          style={{ scale: 1 / size }}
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
  // After a tap, the buttons stay until the next tap somewhere else.
  React.useEffect(() => {
    if (!hot) return
    const away = (event: PointerEvent) => !(event.target as Element).closest?.("[data-link]") && setHot(undefined)
    addEventListener("pointerdown", away, true)
    return () => removeEventListener("pointerdown", away, true)
  }, [hot])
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
            {/* A gap in the color of the board, so lines that cross stay apart. */}
            <path d={line.path} strokeWidth="6" className="stroke-background" />
            <path
              d={line.path}
              strokeWidth={hot === line.id ? 2.5 : 1.75}
              strokeLinecap="round"
              strokeDasharray={line.dashed ? "2 6" : undefined}
              className={cn(
                "transition-[stroke]",
                hot === line.id
                  ? "stroke-brand-500"
                  : line.tone && line.tone !== "gray"
                    ? tones[line.tone].stroke
                    : "[stroke:color-mix(in_oklab,var(--foreground)_32%,var(--background))]"
              )}
            />
            {line.live && (
              <g className="motion-reduce:hidden">
                <path d={line.path} pathLength="100" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="14 186" className="stroke-brand-500/60">
                  <animate attributeName="stroke-dashoffset" from="14" to="-86" dur="1.8s" repeatCount="indefinite" />
                </path>
                <circle r="7" className="fill-brand-500/20">
                  <animateMotion dur="1.8s" repeatCount="indefinite" path={line.path} />
                </circle>
                <circle r="3" className="fill-brand-500">
                  <animateMotion dur="1.8s" repeatCount="indefinite" path={line.path} />
                </circle>
              </g>
            )}
            {(onRemove || onInsert) && (
              <path
                d={line.path}
                strokeWidth={20 / Math.min(1, zoom)}
                data-link=""
                className="pointer-events-auto stroke-transparent"
                onPointerEnter={() => setHot(line.id)}
                onPointerLeave={(event) => event.pointerType !== "touch" && setHot(undefined)}
                // A finger has no hover, so a tap shows the buttons and keeps them.
                onPointerDown={(event) => event.pointerType === "touch" && event.stopPropagation()}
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
            className="stroke-brand-500"
          />
        )}
      </svg>
      {children}
      <div className="pointer-events-none absolute top-0 left-0 z-10">
        {lines.map((line) => {
          const [x, y] = [(line.a.x + line.b.x) / 2, (line.a.y + line.b.y) / 2]
          const button =
            "flex size-7 items-center justify-center text-muted-foreground outline-none pointer-coarse:size-9 first:rounded-l-full last:rounded-r-full hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground [&_svg]:size-3.5"
          return (
            <div
              key={line.id}
              data-link=""
              onPointerEnter={() => setHot(line.id)}
              onPointerLeave={(event) => event.pointerType !== "touch" && setHot(undefined)}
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
                    "rounded-full bg-popover px-2 text-[11px] leading-5 font-medium whitespace-nowrap shadow-[0_1px_2px_rgb(0_0_0/0.08)] ring-1 ring-border",
                    line.tone ? tones[line.tone].text : "text-muted-foreground"
                  )}
                >
                  {line.label}
                </span>
              )}
              {(onInsert || onRemove) && (
                <span
                  className={cn(
                    "flex scale-80 rounded-full bg-popover opacity-0 shadow-[0_1px_2px_rgb(0_0_0/0.1),0_6px_14px_-5px_rgb(0_0_0/0.3)] ring-1 ring-border transition-[opacity,scale] duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] focus-within:scale-100 focus-within:opacity-100 motion-reduce:transition-none",
                    line.label && "absolute left-full ml-1",
                    hot === line.id && !draft && "pointer-events-auto scale-100 opacity-100"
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
