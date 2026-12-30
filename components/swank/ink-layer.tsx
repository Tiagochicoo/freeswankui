"use client"

import * as React from "react"

import { scaleOf } from "@/components/swank/canvas-object"
import { cn } from "@/lib/utils"

export type InkStroke = {
  id: string
  kind: "pen" | "highlighter"
  /** Any CSS color. */ color: string
  size: number
  /** x, y and pressure from 0 to 1. */ points: [number, number, number][]
}

export type InkLayerProps = {
  strokes: InkStroke[]
  onStrokesChange: (strokes: InkStroke[]) => void
  /** Leave out to show the drawing without catching the pointer. */
  tool?: "pen" | "highlighter" | "eraser"
  color?: string
  size?: number
  /** How far the drawing surface reaches past its parent on every side, for a layer inside a moving canvas. */
  reach?: number
  className?: string
}

/** The outline of a pen line, so its width can change along the way. */
export function inkOutline(points: InkStroke["points"], size: number) {
  if (points.length < 3) {
    const [x, y] = points[0]
    return `M${x - size / 2} ${y}a${size / 2} ${size / 2} 0 1 0 ${size} 0a${size / 2} ${size / 2} 0 1 0 ${-size} 0Z`
  }
  const left: string[] = []
  const right: string[] = []
  points.forEach(([x, y, pressure], i) => {
    const [ax, ay] = points[Math.max(0, i - 1)]
    const [bx, by] = points[Math.min(points.length - 1, i + 1)]
    const long = Math.hypot(bx - ax, by - ay) || 1
    const ease = Math.min(1, (i + 1) / 4, (points.length - i) / 4)
    const half = (size / 2) * (0.35 + 0.65 * pressure) * (0.35 + 0.65 * ease)
    const [nx, ny] = [(-(by - ay) / long) * half, ((bx - ax) / long) * half]
    left.push(`${(x + nx).toFixed(1)} ${(y + ny).toFixed(1)}`)
    right.unshift(`${(x - nx).toFixed(1)} ${(y - ny).toFixed(1)}`)
  })
  // Curves through the middle of every pair of points, so fast strokes have no corners.
  const ring = [...left, ...right].map((point) => point.split(" ").map(Number))
  const mid = (i: number) => {
    const [p, q] = [ring[i % ring.length], ring[(i + 1) % ring.length]]
    return `${((p[0] + q[0]) / 2).toFixed(1)} ${((p[1] + q[1]) / 2).toFixed(1)}`
  }
  return `M${mid(0)}${ring.map((_, i) => `Q${ring[(i + 1) % ring.length].join(" ")} ${mid(i + 1)}`).join("")}Z`
}

export function InkPath({ stroke, className }: { stroke: InkStroke; className?: string }) {
  if (stroke.kind === "highlighter")
    return (
      <path
        d={`M${stroke.points.map(([x, y]) => `${x} ${y}`).join("L")}${stroke.points.length < 2 ? "h0.1" : ""}`}
        fill="none"
        stroke={stroke.color}
        strokeWidth={stroke.size * 4}
        strokeLinecap="square"
        strokeLinejoin="round"
        className={cn("opacity-45 mix-blend-multiply dark:opacity-35 dark:mix-blend-normal", className)}
      />
    )
  return (
    <path
      d={inkOutline(stroke.points, stroke.size)}
      fill={stroke.color}
      stroke={stroke.color}
      strokeWidth="0.6"
      strokeLinejoin="round"
      className={className}
    />
  )
}

export function InkLayer({ strokes, onStrokesChange, tool, color = "#3b82f6", size = 5, reach = 0, className }: InkLayerProps) {
  const [draft, setDraft] = React.useState<InkStroke | null>(null)
  const pen = React.useRef<{ scale: number; stroke: InkStroke } | null>(null)
  const latest = React.useRef(strokes)
  React.useEffect(() => {
    latest.current = strokes
  }, [strokes])
  const erase = (x: number, y: number) => {
    const kept = latest.current.filter((stroke) => !stroke.points.some(([a, b]) => Math.hypot(a - x, b - y) < 10 + stroke.size))
    if (kept.length === latest.current.length) return
    latest.current = kept
    onStrokesChange(kept)
  }
  const add = (event: React.PointerEvent<HTMLElement>) => {
    const hold = pen.current!
    const area = event.currentTarget.getBoundingClientRect()
    const steps = event.nativeEvent.getCoalescedEvents?.() ?? []
    for (const step of steps.length ? steps : [event.nativeEvent]) {
      const x = (step.clientX - area.left) / hold.scale - reach
      const y = (step.clientY - area.top) / hold.scale - reach
      if (tool === "eraser") {
        erase(x, y)
        continue
      }
      const last = hold.stroke.points.at(-1)
      const far = last ? Math.hypot(x - last[0], y - last[1]) : 0
      if (last && far < 1.5) continue
      // A stylus reports pressure. For a mouse or a finger, speed stands in for it.
      const raw = step.pointerType === "pen" ? step.pressure : Math.max(0.25, 1 - far / 34)
      const pressure = last ? last[2] * 0.7 + raw * 0.3 : raw
      // Pulls each point toward the last one, which takes the shake out of the line.
      const point: [number, number, number] = last ? [last[0] + (x - last[0]) * 0.6, last[1] + (y - last[1]) * 0.6, pressure] : [x, y, pressure]
      hold.stroke = { ...hold.stroke, points: [...hold.stroke.points, point] }
    }
    if (tool !== "eraser") setDraft(hold.stroke)
  }
  const finish = () => {
    const done = pen.current?.stroke
    pen.current = null
    setDraft(null)
    if (done?.points.length) onStrokesChange([...latest.current, done])
  }
  const drop = () => {
    pen.current = null
    setDraft(null)
  }
  // The pointer shows the size and color of the tip.
  const tip = Math.max(5, Math.min(60, tool === "highlighter" ? size * 4 : tool === "eraser" ? 18 : size))
  const half = Math.ceil(tip / 2) + 2
  const dot = `<svg xmlns='http://www.w3.org/2000/svg' width='${half * 2}' height='${half * 2}'><circle cx='${half}' cy='${half}' r='${tip / 2}' fill='${tool === "eraser" ? "white" : color}' fill-opacity='${tool === "pen" ? 1 : 0.5}' stroke='${tool === "eraser" ? "black" : "white"}' stroke-opacity='.7'/></svg>`
  return (
    <div
      role="img"
      aria-label={`Drawing with ${strokes.length} ${strokes.length === 1 ? "line" : "lines"}`}
      onPointerDown={(event) => {
        if (!tool || pen.current || event.button !== 0) return
        event.stopPropagation()
        event.currentTarget.setPointerCapture(event.pointerId)
        pen.current = {
          scale: scaleOf(event.currentTarget),
          stroke: { id: crypto.randomUUID(), kind: tool === "highlighter" ? "highlighter" : "pen", color, size, points: [] },
        }
        add(event)
      }}
      onPointerMove={(event) => pen.current && add(event)}
      onPointerUp={finish}
      onPointerCancel={drop}
      className={cn("absolute touch-none", tool ? "cursor-crosshair" : "pointer-events-none", className)}
      style={{ inset: -reach, cursor: tool && `url("data:image/svg+xml,${encodeURIComponent(dot)}") ${half} ${half}, crosshair` }}
    >
      <svg aria-hidden className="pointer-events-none absolute overflow-visible" width="1" height="1" style={{ left: reach, top: reach }}>
        {strokes.map((stroke) => (
          <InkPath key={stroke.id} stroke={stroke} />
        ))}
        {draft && draft.points.length > 0 && <InkPath stroke={draft} />}
      </svg>
    </div>
  )
}
