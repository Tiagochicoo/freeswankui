"use client"

import * as React from "react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { BranchGraph, type BranchRow } from "@/components/swank/branch-graph"
import { Card } from "@/components/swank/card"
import { clock, ElapsedTime } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"

export type AgentBranchRow = BranchRow & { agent: string; text: string; seconds?: number; waits?: boolean }

export function AgentBranches({ rows, className }: { rows: AgentBranchRow[]; className?: string }) {
  const [selected, setSelected] = React.useState<string>()
  return (
    <Card className={className}>
      <BranchGraph
        label="Agent run"
        rows={rows}
        selected={selected}
        onSelect={(id) => setSelected(selected === id ? undefined : id)}
        renderRow={(row) => (
          <span className="flex min-w-0 flex-1 items-center gap-2">
            <AgentMark name={row.agent} working={row.live} className="size-3.5" />
            <span className="font-medium">{row.agent}</span>
            <span className="min-w-0 flex-1 truncate text-muted-foreground">{row.live ? <ShimmerText>{row.text}</ShimmerText> : row.text}</span>
            {row.waits ? (
              <Badge>Waits</Badge>
            ) : row.live ? (
              <ElapsedTime from={row.seconds} className="text-xs text-muted-foreground" />
            ) : (
              row.seconds !== undefined && <span className="text-xs text-muted-foreground tabular-nums">{clock(row.seconds)}</span>
            )}
          </span>
        )}
      />
    </Card>
  )
}
