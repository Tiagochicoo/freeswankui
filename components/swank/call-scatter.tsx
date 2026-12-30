"use client"

import * as React from "react"
import { Sparkles } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type LensCall = { /** Seconds since the start. */ at: number; ms: number; tool: string; failed?: boolean }

export function CallScatter({
  calls,
  /** Explains a marked window. */ explain,
  className,
}: {
  calls: LensCall[]
  explain?: (calls: LensCall[]) => string
  className?: string
}) {
  const end = Math.max(...calls.map((call) => call.at)) + 1
  const max = Math.max(...calls.map((call) => call.ms))
  const [range, setRange] = React.useState<[number, number]>([end * 0.52, end * 0.72])
  const box = React.useRef<HTMLDivElement>(null)
  const from = React.useRef<number>(undefined)
  const time = (event: React.PointerEvent) => {
    const rect = box.current!.getBoundingClientRect()
    return Math.max(0, Math.min(end, ((event.clientX - rect.left) / rect.width) * end))
  }
  const [low, high] = [Math.min(...range), Math.max(...range)]
  const inside = calls.filter((call) => call.at >= low && call.at <= high)
  const p95 = inside.map((call) => call.ms).toSorted((a, b) => a - b)[Math.floor(inside.length * 0.95)] ?? 0
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div
        ref={box}
        role="group"
        aria-label="Calls over time. Drag to mark a window."
        className="relative h-36 cursor-crosshair touch-none select-none"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          from.current = time(event)
          setRange([from.current, from.current])
        }}
        onPointerMove={(event) => from.current !== undefined && setRange([from.current, time(event)])}
        onPointerUp={() => {
          from.current = undefined
          if (high - low < end * 0.02) setRange([Math.max(0, low - end * 0.05), Math.min(end, low + end * 0.05)])
        }}
      >
        <span
          aria-hidden
          className="absolute inset-y-0 rounded-md bg-brand-500/10 ring-1 ring-brand-500/50"
          style={{ left: `${(low / end) * 100}%`, width: `${((high - low) / end) * 100}%` }}
        />
        {calls.map((call, i) => (
          <span
            key={i}
            aria-hidden
            className={cn(
              "absolute bottom-0 w-[3px] rounded-t-full transition-opacity",
              call.failed ? tones.red.solid : tones.blue.solid,
              !inside.includes(call) && "opacity-25"
            )}
            style={{ left: `${(call.at / end) * 100}%`, height: `${Math.max(3, (call.ms / max) * 100)}%` }}
          />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between border-t border-border/70 pt-1.5 text-[11px] text-muted-foreground tabular-nums">
        <span>0s</span>
        <span>{Math.round(end / 2)}s</span>
        <span>{Math.round(end)}s</span>
      </div>
      <dl className="mt-3 grid grid-cols-3 gap-3">
        {[
          ["Calls", inside.length],
          ["Slowest 5% take", `${(p95 / 1000).toFixed(1)}s`],
          ["Failed", inside.filter((call) => call.failed).length],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-base font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      {explain && (
        <p role="status" className="mt-3 flex gap-2 rounded-xl bg-muted/60 p-3 leading-5">
          <Sparkles aria-hidden className="mt-0.5 size-3.5 shrink-0 text-violet-600 dark:text-violet-400" />
          {explain(inside)}
        </p>
      )}
    </div>
  )
}
