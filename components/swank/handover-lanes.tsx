"use client"

import * as React from "react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankAvatar } from "@/components/swank/avatar"
import { TimeLanes } from "@/components/swank/time-lanes"

import { cn } from "@/lib/utils"

export type HoldSpan = { id: string; owner: string; start: number; end: number; note: string }

export function HandoverLanes({
  owners,
  spans,
  formatTime = (value) => String(value),
  className,
}: {
  owners: { name: string; person?: boolean }[]
  /** In order of time. */ spans: HoldSpan[]
  formatTime?: (value: number) => string
  className?: string
}) {
  const [picked, setPicked] = React.useState(spans[0]?.id)
  const [start, end] = [spans[0].start, spans.at(-1)!.end]
  const idle = spans.slice(1).reduce((sum, span, i) => sum + span.start - spans[i].end, 0)
  const span = spans.find((item) => item.id === picked) ?? spans[0]
  const at = spans.indexOf(span)
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="mb-4 flex flex-wrap gap-x-6 gap-y-1">
        <p>
          <span className="font-semibold tabular-nums">{end - start} min</span> <span className="text-muted-foreground">in total</span>
        </p>
        <p>
          <span className="font-semibold tabular-nums">{idle} min</span> <span className="text-muted-foreground">spent between owners</span>
        </p>
      </div>
      <TimeLanes
        label="Owners over time"
        start={start}
        end={end}
        laneHeight={44}
        labelWidth={130}
        formatTick={formatTime}
        selected={picked}
        onSelect={setPicked}
        links={spans.slice(1).map((item, i) => [spans[i].id, item.id])}
        lanes={owners.map((owner) => ({
          id: owner.name,
          label: (
            <span className="flex items-center gap-2">
              {owner.person ? <SwankAvatar name={owner.name} className="size-5 text-[8px]" /> : <AgentMark name={owner.name} />}
              <span className="truncate">{owner.name}</span>
            </span>
          ),
          bars: spans
            .filter((item) => item.owner === owner.name)
            .map((item) => ({
              id: item.id,
              start: item.start,
              end: item.end,
              tone: owner.person ? ("amber" as const) : ("blue" as const),
              label: `${item.end - item.start}m`,
              title: item.note,
            })),
        }))}
      />
      <p key={span.id} className="mt-3 flex items-center gap-3 rounded-xl bg-muted/60 px-3 py-2.5 transition-opacity duration-200 starting:opacity-0">
        <span className="text-muted-foreground tabular-nums">{formatTime(span.start)}</span>
        <span className="min-w-0 flex-1">
          <span className="font-medium">{span.owner}</span> {span.note}
        </span>
        {at > 0 && <span className="text-xs text-muted-foreground tabular-nums">waited {span.start - spans[at - 1].end} min</span>}
      </p>
    </div>
  )
}
