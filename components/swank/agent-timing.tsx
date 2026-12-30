"use client"

import * as React from "react"

import { clock } from "@/components/swank/elapsed-time"
import { cn } from "@/lib/utils"

export type TimingLevel = "idle" | "think" | "tool"
export type TimingRow = { agent: string; /** Where each level starts, in seconds. */ signal: { at: number; level: TimingLevel; label?: string }[] }
export type AgentTimingProps = {
  rows: TimingRow[]
  end: number
  /** Handoffs as [from, to, second]. */ handoffs?: [string, string, number][]
  className?: string
}

export function AgentTiming({ rows, end, handoffs = [], className }: AgentTimingProps) {
  const [at, setAt] = React.useState<number>()
  const [w, h, pad] = [640, 64, 76]
  const x = (second: number) => pad + (second / end) * (w - pad - 10)
  const y = (row: number, level: TimingLevel) => row * h + { idle: 52, think: 34, tool: 16 }[level]
  const row = (name: string) => rows.findIndex((item) => item.agent === name)
  return (
    <figure className={cn("w-full overflow-x-auto rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <svg
        role="img"
        aria-label="Timing of each agent"
        viewBox={`0 0 ${w} ${rows.length * h + 22}`}
        className="w-full min-w-120"
        onMouseLeave={() => setAt(undefined)}
        onMouseMove={(event) => {
          const box = event.currentTarget.getBoundingClientRect()
          const px = ((event.clientX - box.left) / box.width) * w
          setAt(px < pad ? undefined : Math.min(end, ((px - pad) / (w - pad - 10)) * end))
        }}
      >
        {rows.map((item, i) => {
          const level = (second: number) => item.signal.findLast((s) => s.at <= second)?.level ?? "idle"
          const d = item.signal.map((s, n) => `${n ? `H${x(s.at)}V` : `M${x(s.at)} `}${y(i, s.level)}`).join("") + `H${x(end)}`
          return (
            <g key={item.agent}>
              <line x1={pad} x2={w - 10} y1={y(i, "idle")} y2={y(i, "idle")} className="stroke-border" strokeDasharray="2 4" />
              <text x="0" y={i * h + 38} className="fill-foreground text-[12px] font-medium">
                {item.agent}
              </text>
              {item.signal.map(
                (s, n) =>
                  s.label && (
                    <text key={n} x={x(s.at) + 5} y={y(i, s.level) - 4} className="fill-muted-foreground text-[10px]">
                      {s.label}
                    </text>
                  )
              )}
              <path
                d={d}
                fill="none"
                strokeWidth="1.75"
                strokeLinejoin="round"
                className={(["stroke-blue-500", "stroke-violet-500", "stroke-emerald-500", "stroke-amber-500"] as const)[i % 4]}
              />
              {at !== undefined && <circle cx={x(at)} cy={y(i, level(at))} r="3.5" className="fill-foreground" />}
            </g>
          )
        })}
        {handoffs.map(([from, to, second]) => {
          const [a, b] = [row(from), row(to)]
          const down = b > a
          const [y1, y2] = [a * h + (down ? 52 : 34), b * h + (down ? 34 : 52)]
          return (
            <g key={`${from}${to}${second}`} className="stroke-foreground/50">
              <line x1={x(second)} x2={x(second)} y1={y1} y2={y2} strokeDasharray="3 3" />
              <path d={`M${x(second) - 3.5} ${y2 + (down ? -5 : 5)}L${x(second)} ${y2}L${x(second) + 3.5} ${y2 + (down ? -5 : 5)}`} fill="none" />
            </g>
          )
        })}
        {at !== undefined && <line x1={x(at)} x2={x(at)} y1="0" y2={rows.length * h} className="stroke-foreground/30" />}
        {Array.from({ length: 6 }, (_, i) => (end / 5) * i).map((second) => (
          <text key={second} x={x(second)} y={rows.length * h + 16} textAnchor="middle" className="fill-muted-foreground text-[10px]">
            {clock(second)}
          </text>
        ))}
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        {at === undefined
          ? "Low is idle, middle is thinking, high is using a tool."
          : rows.map((item) => `${item.agent}: ${item.signal.findLast((s) => s.at <= at)?.level ?? "idle"}`).join(", ")}
      </figcaption>
    </figure>
  )
}
