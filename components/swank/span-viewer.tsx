"use client"

import * as React from "react"
import { ChevronRight } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { niceCeil } from "@/components/swank/line-chart"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type TraceSpan = {
  id: string
  name: string
  kind: "agent" | "model" | "tool"
  start: number
  end: number
  cost?: number
  parent?: string
  failed?: boolean
}
const spanTone = { agent: "violet", model: "blue", tool: "amber" } as const

export function SpanViewer({ spans, unit = "s", className }: { spans: TraceSpan[]; unit?: string; className?: string }) {
  const [closed, setClosed] = React.useState<string[]>([])
  const [picked, setPicked] = React.useState<string>()
  const [box, room] = useWidth<HTMLDivElement>()
  const tight = room > 0 && room < 520
  const end = Math.max(...spans.map((span) => span.end))
  const leaves = spans.filter((span) => !spans.some((other) => other.parent === span.id))
  const slowest = leaves.toSorted((a, b) => b.end - b.start - (a.end - a.start))[0]
  const rows: { span: TraceSpan; depth: number; kids: number }[] = []
  const walk = (parent: string | undefined, depth: number) =>
    spans
      .filter((span) => span.parent === parent)
      .forEach((span) => {
        rows.push({ span, depth, kids: spans.filter((other) => other.parent === span.id).length })
        if (!closed.includes(span.id)) walk(span.id, depth + 1)
      })
  walk(undefined, 0)
  const step = niceCeil(end / 5)
  return (
    <div ref={box} className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <table className="w-full table-fixed text-left">
        <thead>
          <tr className="h-9 border-b border-border/70 text-xs text-muted-foreground">
            <th className={cn("px-4 font-medium", !tight && "w-52")}>Step</th>
            {tight ? <th className="w-14 text-right font-medium">Time</th> : <th className="relative font-normal">
              {Array.from({ length: Math.floor(end / step) + 1 }, (_, i) => (
                <span key={i} className="absolute top-2.5 tabular-nums" style={{ left: `${((i * step) / end) * 100}%` }}>
                  {Number((i * step).toFixed(1))}
                  {unit}
                </span>
              ))}
            </th>}
            <th className="w-20 px-4 text-right font-medium">Cost</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ span, depth, kids }) => {
            const open = !closed.includes(span.id)
            return (
              <tr
                key={span.id}
                onClick={() => setPicked(picked === span.id ? undefined : span.id)}
                className={cn("border-b border-border/50 last:border-0 hover:bg-muted/50", tight ? "h-12" : "h-8", picked === span.id && "bg-muted/70")}
              >
                <td className="truncate px-4">
                  <span className="flex items-center gap-1.5" style={{ paddingLeft: depth * 14 }}>
                    {kids > 0 ? (
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-label={`${open ? "Fold" : "Unfold"} ${span.name}`}
                        onClick={(event) => {
                          event.stopPropagation()
                          setClosed(open ? [...closed, span.id] : closed.filter((id) => id !== span.id))
                        }}
                        className="relative -ml-1 rounded-sm p-0.5 outline-none after:absolute after:-inset-2 focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <ChevronRight className={cn("size-3 transition-[rotate]", open && "rotate-90")} />
                      </button>
                    ) : (
                      <span className="w-3" />
                    )}
                    <span className="truncate">{span.name}</span>
                    {tight && span.id === slowest?.id && <span className={cn("shrink-0 text-[11px] font-medium", tones.red.text)}>Slowest</span>}
                  </span>
                  {tight && (
                    <span aria-hidden className="relative mt-1.5 block h-1.5 rounded-full bg-foreground/5">
                      <span
                        className={cn("absolute inset-y-0 min-w-1 rounded-full", span.failed ? tones.red.solid : tones[spanTone[span.kind]].solid, kids > 0 && "opacity-35")}
                        style={{ left: `${(span.start / end) * 100}%`, width: `${((span.end - span.start) / end) * 100}%` }}
                      />
                    </span>
                  )}
                </td>
                {tight ? (
                  <td className="text-right text-xs text-muted-foreground tabular-nums">
                    {Number((span.end - span.start).toFixed(1))}
                    {unit}
                  </td>
                ) : (
                <td className="relative">
                  <span
                    className={cn(
                      "absolute top-2 h-4 min-w-1 rounded-[min(4px,var(--radius,4px))]",
                      span.failed ? tones.red.solid : tones[spanTone[span.kind]].solid,
                      kids > 0 && "opacity-35"
                    )}
                    style={{ left: `${(span.start / end) * 100}%`, width: `${((span.end - span.start) / end) * 100}%` }}
                  />
                  <span
                    className="absolute top-2 px-1.5 text-[11px] leading-4 whitespace-nowrap text-muted-foreground tabular-nums"
                    style={span.end / end > 0.8 ? { right: `${100 - (span.start / end) * 100}%` } : { left: `${(span.end / end) * 100}%` }}
                  >
                    {Number((span.end - span.start).toFixed(1))}
                    {unit}
                    {span.id === slowest?.id && <span className={cn("ml-1.5 font-medium", tones.red.text)}>Slowest</span>}
                  </span>
                </td>
                )}
                <td className="px-4 text-right text-xs text-muted-foreground tabular-nums">{span.cost ? `$${span.cost.toFixed(3)}` : ""}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <div className="flex flex-wrap gap-4 border-t border-border/70 px-4 py-2.5 text-xs text-muted-foreground">
        {(["agent", "model", "tool"] as const).map((kind) => (
          <span key={kind} className="flex items-center gap-1.5">
            <span aria-hidden className={cn("size-2 rounded-sm", tones[spanTone[kind]].solid)} />
            {{ agent: "Agent", model: "Model call", tool: "Tool call" }[kind]}
          </span>
        ))}
        {spans.some((span) => span.failed) && (
          <span className="flex items-center gap-1.5">
            <span aria-hidden className={cn("size-2 rounded-sm", tones.red.solid)} />
            Failed
          </span>
        )}
        <span className="ml-auto tabular-nums">
          {Number(end.toFixed(1))}
          {unit}, ${spans.reduce((sum, span) => sum + (span.cost ?? 0), 0).toFixed(3)}
        </span>
      </div>
    </div>
  )
}
