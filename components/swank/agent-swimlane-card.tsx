"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Collapse } from "@/components/swank/collapse"
import { clock } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { type LaneBar, TimeLanes } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type AgentSwimlaneCardProps = {
  title: string
  lanes: { agent: string; bars: LaneBar[] }[]
  /** Handoffs as pairs of bar ids. */ handoffs: [string, string][]
  end: number
  now?: number
  defaultOpen?: boolean
  className?: string
}

export function AgentSwimlaneCard({ title, lanes, handoffs, end, now, defaultOpen = true, className }: AgentSwimlaneCardProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const current = lanes.find((lane) => lane.bars.some((bar) => bar.live))
  return (
    <div className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 rounded-2xl p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <AgentMark tile name={current?.agent ?? lanes[0].agent} working={Boolean(current)} />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold">{title}</span>
          <span className="block text-muted-foreground">
            {current ? <ShimmerText>With {current.agent}</ShimmerText> : "Finished"}, {handoffs.length} handoffs
          </span>
        </span>
        <ChevronDown aria-hidden className={cn("size-4 text-muted-foreground transition-[rotate]", open && "rotate-180")} />
      </button>
      <Collapse open={open}>
        <div className="px-4 pb-4">
          <div className="-my-1 overflow-x-auto py-1">
          <TimeLanes
            className="min-w-100"
            label={title}
            start={0}
            end={end}
            now={now}
            labelWidth={82}
            laneHeight={36}
            links={handoffs}
            formatTick={clock}
            lanes={lanes.map((lane) => ({ id: lane.agent, label: (
                <span className="flex items-center gap-2">
                  <AgentMark name={lane.agent} working={lane.agent === current?.agent} className="size-3.5" />
                  {lane.agent}
                </span>
              ),
              bars: lane.bars,
            }))}
          />
          </div>
        </div>
      </Collapse>
    </div>
  )
}
