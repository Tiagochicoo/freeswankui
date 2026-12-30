"use client"

import * as React from "react"

import { agentHue, AgentMark } from "@/components/swank/agent-mark"
import { clock } from "@/components/swank/elapsed-time"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type TimingLevel = "idle" | "think" | "tool"
export type TimingRow = { agent: string; /** Where each level starts, in seconds. */ signal: { at: number; level: TimingLevel; label?: string }[] }
export type SignalLinesProps = {
  rows: TimingRow[]
  end: number
  /** Handoffs as [from, to, second]. */ handoffs?: [string, string, number][]
  className?: string
}

const levels = { idle: "Idle", think: "Thinking", tool: "Using a tool" } as const

export function SignalLines({ rows, end, handoffs = [], className }: SignalLinesProps) {
  const [at, setAt] = React.useState<number>()
  const [box, room] = useWidth<HTMLDivElement>()
  const tight = room > 0 && room < 480
  // Names move above their line when there is no room for a column.
  const [w, h, pad, side, top] = tight ? [room, 100, 1, 1, 22] : [room || 720, 78, 92, 12, 0]
  const x = (second: number) => pad + (second / end) * (w - pad - side)
  const y = (row: number, level: TimingLevel) => row * h + top + { idle: 62, think: 42, tool: 22 }[level]
  const row = (name: string) => rows.findIndex((item) => item.agent === name)
  const level = (item: TimingRow, second: number) => item.signal.findLast((s) => s.at <= second)?.level ?? "idle"
  return (
    <figure className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div ref={box}>
        <svg
          role="img"
          aria-label={`Timing of ${rows.map((item) => item.agent).join(", ")} over ${clock(end)}`}
          viewBox={`0 0 ${w} ${rows.length * h + 24}`}
          className="block w-full touch-pan-y"
          onPointerLeave={() => setAt(undefined)}
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect()
            const px = ((event.clientX - box.left) / box.width) * w
            setAt(px < pad ? undefined : Math.min(end, ((px - pad) / (w - pad - side)) * end))
          }}
        >
          {rows.map((item, i) => {
            const line = item.signal.map((s, n) => `${n ? `H${x(s.at)}V` : `M${x(s.at)} `}${y(i, s.level)}`).join("") + `H${x(end)}`
            return (
              <g key={item.agent} className={agentHue(item.agent).className}>
                {i > 0 && <line x1="0" x2={w} y1={i * h + 0.5} y2={i * h + 0.5} className="stroke-border/70" />}
                {(["think", "tool"] as const).map((name) => (
                  <line key={name} x1={pad} x2={w - side} y1={y(i, name)} y2={y(i, name)} className="stroke-border" strokeDasharray="2 5" />
                ))}
                <path d={`${line}V${y(i, "idle")}H${x(0)}Z`} fill="currentColor" opacity="0.13" />
                <path d={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
                {item.signal.map(
                  (s, n) =>
                    s.label && (
                      <foreignObject key={n} x={x(s.at) + 6} y={y(i, s.level) + 3} width={Math.max(0, x(item.signal[n + 1]?.at ?? end) - x(s.at) - 8)} height={y(i, "idle") - y(i, s.level) - 3}>
                        <span className={cn("block text-[11px] leading-3.5 font-medium text-foreground", s.level === "tool" ? "line-clamp-2" : "truncate")}>{s.label}</span>
                      </foreignObject>
                    )
                )}
              </g>
            )
          })}
          {handoffs.map(([from, to, second]) => {
            const [a, b] = [row(from), row(to)]
            if (a < 0 || b < 0) return null
            const down = b > a
            // Leaves the sender where it goes quiet and ends on the line of the receiver.
            const [y1, y2] = [y(a, "idle"), down ? y(b, level(rows[b], second)) : y(b, "idle")]
            const tip = down ? -1 : 1
            return (
              <g key={`${from}${to}${second}`} className="stroke-foreground/70" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1={x(second)} x2={x(second)} y1={y1} y2={y2 + tip * 3} strokeDasharray="1 4" />
                <circle cx={x(second)} cy={y1} r="3" className="fill-card" />
                <path d={`M${x(second) - 4} ${y2 + tip * 7}L${x(second)} ${y2 + tip * 2}L${x(second) + 4} ${y2 + tip * 7}`} fill="none" />
              </g>
            )
          })}
          {rows.map((item, i) => (
            <foreignObject key={item.agent} x="0" y={tight ? i * h + 6 : i * h + 28} width={tight ? w : pad - 8} height="28">
                  <span className="inline-flex h-7 max-w-full items-center bg-card pr-1.5 gap-2 text-[13px] font-medium text-foreground">
                    <AgentMark name={item.agent} />
                    <span className="truncate">{item.agent}</span>
                  </span>
                </foreignObject>
          ))}
          {at !== undefined && (
            <g className="pointer-events-none">
              <line x1={x(at)} x2={x(at)} y1="0" y2={rows.length * h} className="stroke-foreground/40" />
              {rows.map((item, i) => (
                <circle key={item.agent} cx={x(at)} cy={y(i, level(item, at))} r="4" strokeWidth="2" className={cn("fill-card stroke-current", agentHue(item.agent).className)} />
              ))}
            </g>
          )}
          {Array.from({ length: tight ? 3 : 6 }, (_, i, n = tight ? 2 : 5) => (end / n) * i).map((second, i) => (
            <text
              key={second}
              x={x(second)}
              y={rows.length * h + 17}
              textAnchor={i === 0 ? "start" : i === (tight ? 2 : 5) ? "end" : "middle"}
              className="fill-muted-foreground text-[11px] tabular-nums"
            >
              {clock(second)}
            </text>
          ))}
        </svg>
      </div>
      <figcaption className="mt-3 flex min-h-5 flex-wrap items-center gap-x-5 gap-y-1 border-t border-border/70 pt-3 text-xs text-muted-foreground">
        {at === undefined ? (
          (["idle", "think", "tool"] as const).map((name, i) => (
            <span key={name} className="flex items-center gap-1.5">
              <svg aria-hidden viewBox="0 0 14 12" className="h-3 w-3.5">
                <path d="M0 11H14M0 6H14M0 1H14" className="stroke-foreground/15" />
                <path d={`M0 ${11 - i * 5}H14`} strokeWidth="2" className="stroke-foreground/70" />
              </svg>
              {levels[name]}
            </span>
          ))
        ) : (
          <>
            <span className="w-9 font-medium text-foreground tabular-nums">{clock(at)}</span>
            {rows.map((item) => (
              <span key={item.agent}>
                <span className="font-medium text-foreground">{item.agent}</span> {levels[level(item, at)].toLowerCase()}
              </span>
            ))}
          </>
        )}
      </figcaption>
    </figure>
  )
}
