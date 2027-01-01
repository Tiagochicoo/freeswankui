"use client"

import * as React from "react"

import { CanvasStage, type Draw } from "@/components/swank/canvas-stage"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type MindState = "idle" | "listening" | "thinking" | "searching" | "writing" | "done"

export type MindSphereProps = {
  state: MindState
  /** Words under it, or beside it when it is small. Each state has its own when left out. */
  label?: string
  /** Width of the ball in pixels. */
  size?: number
  /** Puts a small ball and its words on one line, to sit in a chat. */
  inline?: boolean
  className?: string
}

const words: Record<MindState, string> = {
  idle: "Ready when you are",
  listening: "Listening",
  thinking: "Working through it",
  searching: "Looking around",
  writing: "Putting it into words",
  done: "All set",
}
const states = Object.keys(words) as MindState[]

/** How much a dot swells at this moment, from 0 to 1. `turn` is its angle around the ball, `y` its height from -1 to 1. */
const waves: Record<MindState, (turn: number, y: number, time: number) => number> = {
  idle: (_, y, time) => 0.22 + 0.1 * Math.sin(time * 1.1 + y * 2),
  listening: (_, y, time) => Math.max(0, Math.cos(Math.abs(y) * 9 - time * 5)) * (1 - Math.abs(y) * 0.65) * (0.65 + 0.35 * Math.sin(time * 2.7)),
  thinking: (turn, y, time) => Math.max(0, Math.sin(turn * 4 + y * 5.5 - time * 1.7)) ** 1.6,
  searching: (turn, _, time) => Math.max(0, 1 - (((((turn - time * 2.4) / (Math.PI * 2)) % 1) + 1) % 1) * 2.6) ** 1.5,
  writing: (turn, y, time) => Math.max(0, Math.sin(y * 13 + Math.sin(turn) * 0.7 + time * 3.2)) ** 2 * 0.9,
  done: () => 0.5,
}

export function MindSphere({ state, label, size = inlineSize(false), inline, className }: MindSphereProps) {
  const ball = inline ? Math.min(size, inlineSize(true)) : size
  const now = React.useRef(state)
  // Before the canvas repaints, which happens in a later effect.
  React.useLayoutEffect(() => {
    now.current = state
  }, [state])
  const create = (): Draw => {
    const count = Math.round(Math.min(620, Math.max(90, ball * ball * 0.018)))
    const points = Array.from({ length: count }, (_, i) => {
      const y = 1 - ((i + 0.5) / count) * 2
      return { y, ring: Math.sqrt(1 - y * y), turn: (i * 2.399963) % (Math.PI * 2) }
    })
    const shares = Object.fromEntries(states.map((one) => [one, Number(one === now.current)])) as Record<MindState, number>
    return ({ ctx, width, height, time, delta, color, still }) => {
      const radius = Math.min(width, height) * 0.43
      // Each state fades into the next, so the ball never jumps.
      for (const one of states) shares[one] += (Number(one === now.current) - shares[one]) * (still ? 1 : Math.min(1, delta * 4.5))
      const spin = time * 0.32
      const [ct, st] = [Math.cos(0.42), Math.sin(0.42)]
      ctx.fillStyle = color
      for (const point of points) {
        const swell = states.reduce((sum, one) => (shares[one] < 0.004 ? sum : sum + shares[one] * waves[one](point.turn, point.y, time)), 0)
        const out = 1 + swell * 0.045
        const [x, z] = [Math.cos(point.turn + spin) * point.ring * out, Math.sin(point.turn + spin) * point.ring * out]
        const y = point.y * out
        const [y2, z2] = [y * ct - z * st, y * st + z * ct]
        const near = (z2 + 1) / 2
        ctx.globalAlpha = Math.min(1, (0.1 + near * 0.9) * (0.3 + swell * 1.1))
        ctx.beginPath()
        ctx.arc(
          width / 2 + x * radius,
          height / 2 + y2 * radius,
          (radius / 100) * (0.75 + swell * 2.2) * (0.55 + near * 0.6) + (ball < 60 ? 0.35 : 0.15),
          0,
          7
        )
        ctx.fill()
      }
    }
  }
  const text = label ?? words[state]
  return (
    <div role="status" className={cn("flex items-center", inline ? "gap-2.5 text-[13px]" : "flex-col gap-5 text-sm", className)}>
      <span aria-hidden className="relative block shrink-0" style={{ width: ball, height: ball }}>
        <CanvasStage key={ball} create={create} />
      </span>
      <span
        key={text}
        className="font-medium transition-[opacity,translate] duration-300 starting:translate-y-1.5 starting:opacity-0 motion-reduce:transition-none"
      >
        {state === "idle" || state === "done" ? text : <ShimmerText>{text}</ShimmerText>}
      </span>
    </div>
  )
}

function inlineSize(small: boolean) {
  return small ? 28 : 190
}
