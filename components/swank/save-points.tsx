"use client"

import { Undo2 } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { BranchGraph } from "@/components/swank/branch-graph"
import { SwankButton } from "@/components/swank/button"
import { Card } from "@/components/swank/card"

export type Checkpoint = { id: string; label: string; time: string; parent?: string }
export type SavePointsProps = { checkpoints: Checkpoint[]; active: string; onRewind: (id: string) => void; className?: string }

/** Ids from the first checkpoint to this one. */
export function checkpointPath(all: { id: string; parent?: string }[], id?: string): string[] {
  const point = all.find((item) => item.id === id)
  return point ? [...checkpointPath(all, point.parent), point.id] : []
}

export function SavePoints({ checkpoints, active, onRewind, className }: SavePointsProps) {
  const path = checkpointPath(checkpoints, active)
  const lane = new Map<string, number>()
  let used = 0
  for (const point of checkpoints) {
    const first = !checkpoints.some((other) => other.parent === point.parent && lane.has(other.id))
    lane.set(point.id, first ? (lane.get(point.parent ?? "") ?? 0) : ++used)
  }
  return (
    <Card className={className} title="Checkpoints" description="Go back to any point and try again.">
      <BranchGraph
        label="Checkpoints"
        selected={active}
        rows={checkpoints.map((point) => ({
          ...point,
          lane: lane.get(point.id),
          parents: point.parent ? [point.parent] : [],
          faded: !path.includes(point.id),
        }))}
        renderRow={(point) => (
          <span className="group flex min-w-0 flex-1 items-center gap-2">
            <span className="min-w-0 flex-1 truncate">{point.label}</span>
            {point.id === active ? (
              <Badge tone="blue">Now</Badge>
            ) : (
              <SwankButton
                size="sm"
                variant="ghost"
                className="opacity-0 max-sm:w-7 max-sm:px-0 max-sm:opacity-100 pointer-coarse:opacity-100 group-hover:opacity-100 focus-visible:opacity-100"
                onClick={() => onRewind(point.id)}
              >
                <Undo2 />
                <span className="max-sm:sr-only">Go back</span>
              </SwankButton>
            )}
            <time className="w-10 text-right text-xs text-muted-foreground tabular-nums">{point.time}</time>
          </span>
        )}
      />
    </Card>
  )
}
