"use client"

import * as React from "react"
import { Hand, Wrench } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type NetNode = { id: string; label: string; kind: "agent" | "tool"; x: number; y: number; icon?: React.ReactNode; asks?: string }

export function AgentGraph({
  nodes,
  links,
  active = [],
  onAnswer,
  className,
}: {
  /** Positions are in a 100 by 60 field. */ nodes: NetNode[]
  links: [string, string][]
  /** Links in use, as "from-to". */ active?: string[]
  onAnswer?: (id: string) => void
  className?: string
}) {
  const find = (id: string) => nodes.find((node) => node.id === id)!
  const ask = nodes.find((node) => node.asks)
  return (
    <div className={cn("relative aspect-[5/3] w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <svg aria-hidden viewBox="0 0 100 60" className="absolute inset-0 size-full">
        {links.map(([a, b]) => {
          const [from, to] = [find(a), find(b)]
          const on = active.includes(`${a}-${b}`)
          return (
            <g key={`${a}-${b}`}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
                className={on ? tones.blue.stroke : "stroke-foreground/15"}
              />
              {on && (
                <circle r="0.8" className="fill-blue-500 motion-reduce:hidden">
                  <animateMotion dur="0.9s" repeatCount="indefinite" path={`M${from.x} ${from.y}L${to.x} ${to.y}`} />
                </circle>
              )}
            </g>
          )
        })}
      </svg>
      {nodes.map((node) => {
        const busy = active.some((link) => link.split("-").includes(node.id))
        return (
          <div
            key={node.id}
            className="absolute flex -translate-1/2 flex-col items-center gap-1"
            style={{ left: `${node.x}%`, top: `${node.y / 0.6}%` }}
          >
            <span
              className={cn(
                "flex items-center justify-center rounded-full bg-card shadow-xs ring-1 ring-border transition-shadow [&_svg]:size-4",
                node.kind === "agent" ? "size-12 rounded-2xl" : "size-9 text-muted-foreground",
                busy && "ring-2 ring-blue-500",
                node.asks && "ring-2 ring-amber-500"
              )}
            >
              {node.kind === "agent" ? <AgentMark name={node.label} working={busy} className="size-5!" /> : (node.icon ?? <Wrench />)}
            </span>
            <span className="rounded bg-card px-1 text-[11px]">{node.label}</span>
          </div>
        )
      })}
      {ask && (
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-xl bg-amber-500/12 py-1.5 pr-1.5 pl-3 backdrop-blur">
          <Hand aria-hidden className="size-3.5 text-amber-700 dark:text-amber-400" />
          <span className="min-w-0 flex-1 truncate">
            <span className="font-medium">{ask.label}</span> {ask.asks}
          </span>
          <SwankButton size="sm" onClick={() => onAnswer?.(ask.id)}>
            Allow
          </SwankButton>
        </div>
      )}
    </div>
  )
}
