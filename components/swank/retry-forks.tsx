"use client"

import { Undo2 } from "lucide-react"

import { type Checkpoint, checkpointPath } from "@/components/swank/save-points"
import { Badge, tones } from "@/components/swank/badge"
import { BranchGraph } from "@/components/swank/branch-graph"
import { SwankButton } from "@/components/swank/button"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type RetryForksProps = { points: Checkpoint[]; active: string; onRewind: (id: string) => void; className?: string }

export function RetryForks({ points, active, onRewind, className }: RetryForksProps) {
  const [box, room] = useWidth<HTMLDivElement>()
  const path = checkpointPath(points, active)
  const lane = new Map<string, number>()
  let used = 0
  for (const point of points) {
    const first = !points.some((other) => other.parent === point.parent && lane.has(other.id))
    lane.set(point.id, first ? (lane.get(point.parent ?? "") ?? 0) : ++used)
  }
  const depth = (id?: string) => checkpointPath(points, id).length - 1
  const x = (point: Checkpoint) => 70 + depth(point.id) * 146
  const y = (point: Checkpoint) => 20 + lane.get(point.id)! * 76
  const width = Math.max(...points.map(x)) + 74
  const tight = room > 0 && room < width
  return (
    <div ref={box} className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-center gap-2 px-4 pt-4 pb-1">
        <h3 className="font-semibold tracking-[-0.01em]">{points.find((point) => point.id === active)?.label}</h3>
        <Badge tone="blue">{used > 0 ? `Attempt ${(lane.get(active) ?? 0) + 1} of ${used + 1}` : "First attempt"}</Badge>
        {!tight && <span className="ml-auto text-xs text-muted-foreground">Pick a dot to go back and try again</span>}
      </div>
      {tight ? (
        // No room for a map, so the attempts read down the page.
        <div className="px-4 pt-2 pb-4">
          <BranchGraph
            label="Attempts"
            selected={active}
            rows={points.map((point) => ({
              ...point,
              lane: lane.get(point.id),
              parents: point.parent ? [point.parent] : [],
              faded: !path.includes(point.id),
            }))}
            renderRow={(point) => (
              <span className="flex min-w-0 flex-1 items-center gap-2">
                <span className={cn("min-w-0 flex-1 truncate", point.id === active && "font-medium")}>{point.label}</span>
                {point.id !== active && (
                  <SwankButton size="icon-sm" variant="ghost" aria-label={`Go back to ${point.label}`} onClick={() => onRewind(point.id)}>
                    <Undo2 />
                  </SwankButton>
                )}
                <time className="w-9 text-right text-xs text-muted-foreground tabular-nums">{point.time}</time>
              </span>
            )}
          />
        </div>
      ) : (
      <div className="px-3 pt-3 pb-4">
      <div className="relative mx-auto" style={{ width, height: 76 * (used + 1) - 12 }}>
        <svg aria-hidden className="absolute inset-0 size-full">
          {points.map((point) => {
            const parent = points.find((item) => item.id === point.parent)
            if (!parent) return null
            const on = path.includes(point.id)
            const [a, b, c, d] = [x(parent), y(parent), x(point), y(point)]
            return (
              <path
                key={point.id}
                fill="none"
                strokeWidth="2"
                strokeDasharray={on ? undefined : "4 4"}
                className={on ? tones.blue.stroke : tones.gray.stroke}
                d={b === d ? `M${a} ${b}H${c}` : `M${a} ${b}H${a + 40}C${a + 76} ${b} ${a + 60} ${d} ${a + 98} ${d}H${c}`}
              />
            )
          })}
        </svg>
        {points.map((point) => {
          const on = path.includes(point.id)
          return (
            <button
              key={point.id}
              type="button"
              disabled={point.id === active}
              aria-label={`Go back to ${point.label}`}
              onClick={() => onRewind(point.id)}
              style={{ left: x(point) - 68, top: y(point) - 16 }}
              className={cn("group absolute w-34 pt-2 text-center outline-none", !on && "text-muted-foreground")}
            >
              <span
                className={cn(
                  "mx-auto block size-4 rounded-full border-[3px] bg-card ring-offset-2 ring-offset-card transition-[scale] duration-200 ease-[cubic-bezier(.3,1.6,.5,1)] motion-reduce:transition-none group-hover:scale-125 group-focus-visible:ring-2 group-focus-visible:ring-ring",
                  on ? "border-blue-600 dark:border-blue-500" : "border-foreground/35",
                  point.id === active && "bg-blue-600 shadow-[0_0_0_4px_--alpha(var(--color-blue-500)/18%)] group-hover:scale-100 dark:bg-blue-500"
                )}
              />
              <span className="mt-1.5 block truncate px-1 text-xs font-medium">{point.label}</span>
              <span className="block text-[11px] text-muted-foreground tabular-nums">{point.time}</span>
            </button>
          )
        })}
      </div>
      </div>
      )}
    </div>
  )
}
