import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

type End = { x: number; y: number; width?: number; height?: number }

export type CanvasArrowProps = {
  /** A box, or just a point. */
  from: End
  to: End
  shape?: "curved" | "straight" | "stepped"
  /** Which ends get an arrowhead. */
  heads?: "end" | "both" | "none"
  tone?: Tone
  dashed?: boolean
  label?: React.ReactNode
  /** The space left between the arrow and the box. */
  gap?: number
}

type Side = { x: number; y: number; dx: number; dy: number }

/** Leaves each box from the middle of the side that faces the other one. */
function sides(a: End, b: End, gap: number): [Side, Side] {
  const box = (end: End) => ({ w: (end.width ?? 0) / 2, h: (end.height ?? 0) / 2, x: end.x + (end.width ?? 0) / 2, y: end.y + (end.height ?? 0) / 2 })
  const [m, n] = [box(a), box(b)]
  const [farX, farY] = [Math.abs(n.x - m.x) - m.w - n.w, Math.abs(n.y - m.y) - m.h - n.h]
  const across = farX >= farY
  const way = across ? Math.sign(n.x - m.x) || 1 : Math.sign(n.y - m.y) || 1
  const side = (one: ReturnType<typeof box>, way: number): Side =>
    across ? { x: one.x + way * (one.w + gap), y: one.y, dx: way, dy: 0 } : { x: one.x, y: one.y + way * (one.h + gap), dx: 0, dy: way }
  return [side(m, way), side(n, -way)]
}

export function CanvasArrow({ from, to, shape = "curved", heads = "end", tone, dashed, label, gap = 6 }: CanvasArrowProps) {
  const [a, b] = sides(from, to, gap)
  const [midX, midY] = [(a.x + b.x) / 2, (a.y + b.y) / 2]
  const pull = Math.max(20, Math.hypot(b.x - a.x, b.y - a.y) / 2.4)
  let path = `M${a.x} ${a.y}L${b.x} ${b.y}`
  if (shape === "curved") path = `M${a.x} ${a.y}C${a.x + a.dx * pull} ${a.y + a.dy * pull} ${b.x + b.dx * pull} ${b.y + b.dy * pull} ${b.x} ${b.y}`
  if (shape === "stepped") {
    const [cross, along] = a.dx ? [b.y - a.y, b.x - a.x] : [b.x - a.x, b.y - a.y]
    const r = Math.min(10, Math.abs(cross) / 2, Math.abs(along) / 2)
    const [s, t] = [Math.sign(along), Math.sign(cross)]
    path = a.dx
      ? `M${a.x} ${a.y}H${midX - s * r}Q${midX} ${a.y} ${midX} ${a.y + t * r}V${b.y - t * r}Q${midX} ${b.y} ${midX + s * r} ${b.y}H${b.x}`
      : `M${a.x} ${a.y}V${midY - s * r}Q${a.x} ${midY} ${a.x + t * r} ${midY}H${b.x - t * r}Q${b.x} ${midY} ${b.x} ${midY + s * r}V${b.y}`
  }
  const head = (end: Side, other: Side) => {
    const turn = shape === "straight" ? Math.atan2(end.y - other.y, end.x - other.x) : Math.atan2(-end.dy, -end.dx)
    return <path d="M-8 -5L0 0L-8 5" transform={`translate(${end.x} ${end.y}) rotate(${(turn * 180) / Math.PI})`} />
  }
  return (
    <div className="pointer-events-none absolute top-0 left-0">
      <svg
        aria-hidden
        width="1"
        height="1"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("absolute overflow-visible", tone ? tones[tone].stroke : "stroke-foreground/45")}
      >
        <path d={path} strokeDasharray={dashed ? "2 7" : undefined} />
        {heads !== "none" && head(b, a)}
        {heads === "both" && head(a, b)}
      </svg>
      {label && (
        <span
          className="absolute -translate-1/2 rounded-md bg-background px-1.5 text-xs leading-5 font-medium whitespace-nowrap text-muted-foreground"
          style={{ left: midX, top: midY }}
        >
          {label}
        </span>
      )}
    </div>
  )
}
