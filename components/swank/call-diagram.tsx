"use client"

import * as React from "react"
import { Wrench } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankAvatar } from "@/components/swank/avatar"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type SequenceMessage = {
  from: string
  to: string
  text: string
  reply?: boolean
  /** Draws a frame around this and the next messages. */ frame?: { label: string; count: number }
  failed?: boolean
}
export type CallDiagramProps = { actors: { name: string; kind?: "agent" | "person" | "tool" }[]; messages: SequenceMessage[]; className?: string }

export function CallDiagram({ actors, messages, className }: CallDiagramProps) {
  const [over, setOver] = React.useState<number>()
  const [box, room] = useWidth<HTMLDivElement>()
  const inner = room - 24
  // Columns move closer on a phone, and the names go under the faces.
  const tight = room > 0 && inner < actors.length * 140
  const [gap, row, top] = tight ? [Math.max(56, inner / actors.length), 38, 64] : [Math.min(168, room ? inner / actors.length : 168), 34, 50]
  const width = actors.length * gap
  const x = (name: string) => actors.findIndex((actor) => actor.name === name) * gap + gap / 2
  // A frame gets a line of its own for the label, so it never sits on a message.
  const above = (i: number) => messages.slice(0, i + 1).filter((message) => message.frame).length * 18
  const line = (i: number) => top + i * row + 16 + above(i)
  const height = line(messages.length - 1) + 22
  /** From the first to the last message of an actor, which is when it is at work. */
  const busy = (name: string) => {
    const mine = messages.flatMap((message, i) => (message.from === name || message.to === name ? [i] : []))
    return mine.length ? [line(mine[0]), line(mine.at(-1)!)] : undefined
  }
  return (
    <div ref={box} className={cn("w-full overflow-x-auto rounded-2xl bg-card p-3 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="relative mx-auto" style={{ width, height }}>
        {actors.map((actor) => (
          <div
            key={actor.name}
            className={cn(
              "absolute top-0 flex items-center justify-center rounded-xl bg-card font-medium shadow-xs ring-1 ring-border",
              tight ? "h-13 flex-col gap-1 text-xs leading-4" : "h-9 gap-2"
            )}
            style={tight ? { left: x(actor.name) - gap / 2 + 3, width: gap - 6 } : { left: x(actor.name) - 64, width: 128 }}
          >
            {actor.kind === "person" ? (
              <SwankAvatar name={actor.name} className="size-5 text-[8px]" />
            ) : actor.kind === "tool" ? (
              <Wrench aria-hidden className="size-3.5 text-muted-foreground" />
            ) : (
              <AgentMark name={actor.name} />
            )}
            <span className="max-w-full truncate">{actor.name}</span>
          </div>
        ))}
        <svg role="img" aria-label="Messages between the agents" width={width} height={height} className="absolute inset-0">
          {actors.map((actor) => (
            <line key={actor.name} x1={x(actor.name)} x2={x(actor.name)} y1={top - 14} y2={height} className="stroke-foreground/20" strokeDasharray="3 4" />
          ))}
          {messages.map((message, i) => {
            if (!message.frame) return null
            const group = messages.slice(i, i + message.frame.count).flatMap((m) => [x(m.from), x(m.to)])
            const side = tight ? 14 : 26
            const left = Math.min(...group) - side
            return (
              <g key={i}>
                <rect
                  x={left}
                  y={line(i) - 38}
                  width={Math.max(...group) - left + side}
                  height={line(i + message.frame.count - 1) - line(i) + 50}
                  rx="10"
                  className="fill-foreground/3 stroke-foreground/20"
                />
                <text x={left + (tight ? 22 : 36)} y={line(i) - 23} className="fill-muted-foreground text-[11px] font-medium">
                  {message.frame.label}
                </text>
              </g>
            )
          })}
          {actors.map((actor) => {
            const span = actor.kind === "person" ? undefined : busy(actor.name)
            return (
              span && (
                <rect
                  key={actor.name}
                  x={x(actor.name) - 4}
                  y={span[0] - 6}
                  width="8"
                  height={span[1] - span[0] + 12}
                  rx="4"
                  className={actor.kind === "tool" ? "fill-muted stroke-foreground/25" : "fill-brand-100 stroke-brand-500/60 dark:fill-brand-950"}
                />
              )
            )
          })}
          {messages.map((message, i) => {
            const dir = x(message.to) > x(message.from) ? 1 : -1
            const [a, b, y] = [x(message.from) + dir * 5, x(message.to) - dir * 5, line(i)]
            return (
              <g
                key={i}
                onMouseEnter={() => setOver(i)}
                onMouseLeave={() => setOver(undefined)}
                className={cn(
                  "transition-opacity",
                  over !== undefined && over !== i && "opacity-40",
                  message.failed ? "stroke-red-500" : message.reply ? "stroke-foreground/55" : "stroke-brand-600 dark:stroke-brand-400"
                )}
              >
                <rect x={Math.min(a, b)} y={y - 18} width={Math.abs(a - b)} height="26" fill="transparent" stroke="none" />
                <line x1={a} x2={b - dir * 2} y1={y} y2={y} strokeWidth="1.5" strokeDasharray={message.reply ? "4 4" : undefined} />
                <path d={`M${b - dir * 7} ${y - 4}L${b - dir} ${y}L${b - dir * 7} ${y + 4}`} fill="none" strokeWidth="1.5" />
                <text
                  // Long texts stay inside the drawing.
                  x={Math.min(Math.max((a + b) / 2, message.text.length * 3.1 + 2), width - message.text.length * 3.1 - 2)}
                  y={y - 6}
                  textAnchor="middle"
                  strokeWidth="4"
                  paintOrder="stroke"
                  className={cn("stroke-card text-xs", message.failed ? "fill-red-700 dark:fill-red-400" : "fill-foreground")}
                >
                  {message.text}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
