"use client"

import { type Checkpoint, checkpointPath } from "@/components/swank/agent-checkpoints"
import { tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type RewindBranchesProps = { points: Checkpoint[]; active: string; onRewind: (id: string) => void; className?: string }

export function RewindBranches({ points, active, onRewind, className }: RewindBranchesProps) {
  const path = checkpointPath(points, active)
  const lane = new Map<string, number>()
  let used = 0
  for (const point of points) {
    const first = !points.some((other) => other.parent === point.parent && lane.has(other.id))
    lane.set(point.id, first ? (lane.get(point.parent ?? "") ?? 0) : ++used)
  }
  const depth = (id?: string) => checkpointPath(points, id).length - 1
  const x = (point: Checkpoint) => 60 + depth(point.id) * 130
  const y = (point: Checkpoint) => 30 + lane.get(point.id)! * 72
  const width = Math.max(...points.map(x)) + 70
  return (
    <div className={cn("w-full overflow-x-auto rounded-2xl bg-card p-3 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="relative mx-auto" style={{ width, height: 72 * (used + 1) + 10 }}>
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
                d={b === d ? `M${a} ${b}H${c}` : `M${a} ${b}C${a + 50} ${b} ${a + 30} ${d} ${a + 80} ${d}H${c}`}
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
              style={{ left: x(point) - 60, top: y(point) - 8 }}
              className={cn("group absolute w-30 text-center outline-none", !on && "opacity-55")}
            >
              <span
                className={cn(
                  "mx-auto block size-4 rounded-full border-[3px] bg-card transition-[scale] group-hover:scale-125 group-focus-visible:ring-2 group-focus-visible:ring-ring",
                  on ? "border-blue-600 dark:border-blue-500" : "border-foreground/30",
                  point.id === active && "bg-blue-600 group-hover:scale-100 dark:bg-blue-500"
                )}
              />
              <span className="mt-1 block truncate px-1 text-xs font-medium">{point.label}</span>
              <span className="block text-[11px] text-muted-foreground tabular-nums">{point.time}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
