"use client"

import * as React from "react"
import { ZoomOut } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { labelSize, useWidth } from "@/components/swank/time-lanes"
import { type TraceSpan } from "@/components/swank/trace-waterfall"
import { cn } from "@/lib/utils"

export type AgentFlameGraphProps = { spans: TraceSpan[]; className?: string }
const flameTone = { agent: "violet", model: "blue", tool: "amber" } as const
const legend = [
  ["violet", "Agent"],
  ["blue", "Model call"],
  ["amber", "Tool call"],
  ["red", "Failed"],
] as const
const seconds = (value: number) => `${Number(value.toFixed(1))}s`

export function AgentFlameGraph({ spans, className }: AgentFlameGraphProps) {
  const [box, width] = useWidth<HTMLDivElement>()
  const root = spans.find((span) => !span.parent)!
  const [zoom, setZoom] = React.useState(root.id)
  const [over, setOver] = React.useState<string>()
  const focus = spans.find((span) => span.id === zoom) ?? root
  const depth = (span: TraceSpan): number => {
    const parent = spans.find((other) => other.id === span.parent)
    return parent ? depth(parent) + 1 : 0
  }
  const size = focus.end - focus.start
  const total = root.end - root.start
  const row = 34
  const rows = Math.max(...spans.map(depth)) + 1
  const shown = spans.find((span) => span.id === over) ?? focus
  const back = () => setZoom(focus.parent ?? root.id)
  return (
    <div
      onKeyDown={(event) => event.key === "Escape" && back()}
      className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <div className="mb-3 flex h-8 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2">
          <span aria-hidden className={cn("size-2 shrink-0 rounded-full", tones[shown.failed ? "red" : flameTone[shown.kind]].solid)} />
          <span className="truncate font-semibold">{shown.name}</span>
          <span className="shrink-0 text-muted-foreground tabular-nums">
            {seconds(shown.end - shown.start)}, {Math.round(((shown.end - shown.start) / total) * 100)}% of the run
          </span>
        </p>
        {zoom !== root.id && (
          <SwankButton size="sm" onClick={() => setZoom(root.id)}>
            <ZoomOut />
            Show all
          </SwankButton>
        )}
      </div>
      <div aria-hidden className="mb-1.5 flex justify-between text-[11px] text-muted-foreground tabular-nums">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i}>{seconds(focus.start - root.start + (size * i) / 4)}</span>
        ))}
      </div>
      <div ref={box} className="relative overflow-hidden" style={{ height: rows * row }} onMouseLeave={() => setOver(undefined)}>
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} aria-hidden className="absolute inset-y-0 w-px bg-border/60" style={{ left: `calc(${i * 25}% - ${i / 4}px)` }} />
        ))}
        {spans.map((span) => {
          // Cut to the part in view, so a zoomed-out parent keeps its name on screen.
          const from = Math.max(span.start, focus.start)
          const part = Math.max(0, Math.min(span.end, focus.end) - from) / size
          const hidden = part <= 0
          const room = part * width
          const name = labelSize(span.name)
          return (
            <button
              key={span.id}
              type="button"
              tabIndex={hidden ? -1 : undefined}
              aria-hidden={hidden || undefined}
              aria-label={`${span.name}, ${seconds(span.end - span.start)}${span.failed ? ", failed" : ""}`}
              aria-pressed={zoom === span.id}
              onMouseEnter={() => setOver(span.id)}
              onFocus={() => setOver(span.id)}
              onBlur={() => setOver(undefined)}
              onClick={() => (zoom === span.id ? back() : setZoom(span.id))}
              className="group absolute h-8 rounded-md bg-clip-content pr-0.5 text-left text-xs font-medium outline-none transition-[left,width,opacity] duration-350 ease-out motion-reduce:transition-none"
              style={{
                top: depth(span) * row,
                left: `${(Math.min(Math.max(from - focus.start, 0), size) / size) * 100}%`,
                width: `${part * 100}%`,
                opacity: hidden ? 0 : 1,
              }}
            >
              <span className="block size-full rounded-md bg-card">
                <span
                  className={cn(
                    "flex size-full items-center gap-1.5 overflow-hidden rounded-md px-2 whitespace-nowrap inset-ring inset-ring-current/15 transition-[box-shadow] group-hover:inset-ring-current/45 group-focus-visible:inset-ring-2 group-focus-visible:inset-ring-current",
                    tones[span.failed ? "red" : flameTone[span.kind]].soft
                  )}
                >
                  {room >= name + 4 && <span>{span.name}</span>}
                  {room >= name + 44 && <span className="ml-auto font-normal opacity-80 tabular-nums">{seconds(span.end - span.start)}</span>}
                </span>
              </span>
            </button>
          )
        })}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-border/70 pt-3 text-xs text-muted-foreground">
        {legend.map(([tone, label]) => (
          <li key={label} className="flex items-center gap-1.5">
            <span aria-hidden className={cn("size-2 rounded-full", tones[tone].solid)} />
            {label}
          </li>
        ))}
        <li className="ml-auto max-sm:hidden">Select a block to zoom in</li>
      </ul>
    </div>
  )
}
