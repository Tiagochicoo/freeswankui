"use client"

import * as React from "react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { type TraceSpan } from "@/components/swank/trace-waterfall"
import { cn } from "@/lib/utils"

export type AgentFlameGraphProps = { spans: TraceSpan[]; className?: string }
const flameTone = { agent: "violet", model: "blue", tool: "amber" } as const

export function AgentFlameGraph({ spans, className }: AgentFlameGraphProps) {
  const root = spans.find((span) => !span.parent)!
  const [zoom, setZoom] = React.useState(root.id)
  const [over, setOver] = React.useState<string>()
  const focus = spans.find((span) => span.id === zoom) ?? root
  const depth = (span: TraceSpan): number => {
    const parent = spans.find((other) => other.id === span.parent)
    return parent ? depth(parent) + 1 : 0
  }
  const size = focus.end - focus.start
  const rows = Math.max(...spans.map(depth)) + 1
  const shown = spans.find((span) => span.id === over) ?? focus
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="mb-3 flex h-7 items-center justify-between gap-3">
        <p className="truncate">
          <span className="font-medium">{shown.name}</span>{" "}
          <span className="text-muted-foreground tabular-nums">
            {Number((shown.end - shown.start).toFixed(1))}s, {Math.round(((shown.end - shown.start) / (root.end - root.start)) * 100)}% of the run
          </span>
        </p>
        {zoom !== root.id && (
          <SwankButton size="sm" onClick={() => setZoom(root.id)}>
            Show all
          </SwankButton>
        )}
      </div>
      <div className="relative overflow-hidden" style={{ height: rows * 30 }} onMouseLeave={() => setOver(undefined)}>
        {spans.map((span) => {
          const width = ((span.end - span.start) / size) * 100
          return (
            <button
              key={span.id}
              type="button"
              aria-label={`${span.name}, ${Number((span.end - span.start).toFixed(1))} seconds`}
              onMouseEnter={() => setOver(span.id)}
              onFocus={() => setOver(span.id)}
              onClick={() => setZoom(span.id)}
              className={cn(
                "absolute h-7 truncate rounded-md border-r-2 border-card px-2 text-left text-xs font-medium outline-none transition-[left,width,filter] duration-350 hover:brightness-95 focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset motion-reduce:transition-none dark:hover:brightness-125",
                tones[span.failed ? "red" : flameTone[span.kind]].soft
              )}
              style={{ top: depth(span) * 30, left: `${((span.start - focus.start) / size) * 100}%`, width: `${width}%` }}
            >
              {width > 6 && span.name}
            </button>
          )
        })}
      </div>
    </div>
  )
}
