"use client"

import * as React from "react"
import { Wrench } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankAvatar } from "@/components/swank/avatar"
import { cn } from "@/lib/utils"

export type SequenceMessage = {
  from: string
  to: string
  text: string
  reply?: boolean
  /** Draws a frame around this and the next messages. */ frame?: { label: string; count: number }
  failed?: boolean
}
export type AgentSequenceProps = { actors: { name: string; kind?: "agent" | "person" | "tool" }[]; messages: SequenceMessage[]; className?: string }

export function AgentSequence({ actors, messages, className }: AgentSequenceProps) {
  const [over, setOver] = React.useState<number>()
  const [gap, row, top] = [150, 38, 54]
  const width = actors.length * gap
  const x = (name: string) => actors.findIndex((actor) => actor.name === name) * gap + gap / 2
  const height = top + messages.length * row + 24
  return (
    <div className={cn("w-full overflow-x-auto rounded-2xl bg-card p-3 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="relative mx-auto" style={{ width, height }}>
        {actors.map((actor) => (
          <div
            key={actor.name}
            className="absolute top-0 flex h-9 w-32 items-center justify-center gap-2 rounded-lg bg-muted font-medium"
            style={{ left: x(actor.name) - 64 }}
          >
            {actor.kind === "person" ? (
              <SwankAvatar name={actor.name} className="size-5 text-[8px]" />
            ) : actor.kind === "tool" ? (
              <Wrench aria-hidden className="size-3.5 text-muted-foreground" />
            ) : (
              <AgentMark name={actor.name} />
            )}
            {actor.name}
          </div>
        ))}
        <svg role="img" aria-label="Messages between the agents" width={width} height={height} className="absolute inset-0">
          {actors.map((actor) => (
            <line key={actor.name} x1={x(actor.name)} x2={x(actor.name)} y1="36" y2={height} className="stroke-border" strokeDasharray="4 4" />
          ))}
          {messages.map((message, i) => {
            if (!message.frame) return null
            const group = messages.slice(i, i + message.frame.count).flatMap((m) => [x(m.from), x(m.to)])
            const left = Math.min(...group) - 26
            return (
              <g key={i}>
                <rect
                  x={left}
                  y={top + i * row - 14}
                  width={Math.max(...group) - left + 26}
                  height={message.frame.count * row + 2}
                  rx="8"
                  className="fill-foreground/3 stroke-foreground/20"
                />
                <text x={left + 8} y={top + i * row - 2} className="fill-muted-foreground text-[10px] font-medium">
                  {message.frame.label}
                </text>
              </g>
            )
          })}
          {messages.map((message, i) => {
            const [a, b, y] = [x(message.from), x(message.to), top + i * row + 14]
            const dir = b > a ? 1 : -1
            return (
              <g
                key={i}
                onMouseEnter={() => setOver(i)}
                onMouseLeave={() => setOver(undefined)}
                className={cn(
                  "transition-opacity",
                  over !== undefined && over !== i && "opacity-35",
                  message.failed ? "stroke-red-500" : message.reply ? "stroke-foreground/50" : "stroke-blue-500"
                )}
              >
                <rect x={Math.min(a, b)} y={y - 18} width={Math.abs(a - b)} height="26" fill="transparent" stroke="none" />
                <line x1={a} x2={b - dir * 2} y1={y} y2={y} strokeWidth="1.5" strokeDasharray={message.reply ? "4 4" : undefined} />
                <path d={`M${b - dir * 7} ${y - 4}L${b - dir} ${y}L${b - dir * 7} ${y + 4}`} fill="none" strokeWidth="1.5" />
                <text
                  x={(a + b) / 2}
                  y={y - 5}
                  textAnchor="middle"
                  stroke="none"
                  className={cn("text-[11px]", message.failed ? "fill-red-700 dark:fill-red-400" : "fill-foreground")}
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
