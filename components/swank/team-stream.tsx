"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankAvatar } from "@/components/swank/avatar"
import { Card } from "@/components/swank/card"
import { SegmentedControl } from "@/components/swank/segmented-control"

export type StreamEvent = {
  id: string
  who: string
  agent?: boolean
  time: string
  text: string
  /** Quoted result under the line. */ quote?: string
  to?: string
}

export function TeamStream({ events, className }: { events: StreamEvent[]; className?: string }) {
  const [filter, setFilter] = React.useState("all")
  const shown = events.filter((event) => filter === "all" || (filter === "agents") === !!event.agent)
  return (
    <Card
      className={className}
      title="Activity"
      action={
        <SegmentedControl
          label="Show"
          options={[
            { value: "all", label: "All" },
            { value: "people", label: "People" },
            { value: "agents", label: "Agents" },
          ]}
          value={filter}
          onValueChange={setFilter}
        />
      }
    >
      <ol>
        {shown.map((event, i) => (
          <li key={event.id} className="relative flex gap-3 pb-5 transition-opacity duration-300 last:pb-0 starting:opacity-0">
            {i < shown.length - 1 && <span aria-hidden className="absolute top-8 bottom-1 left-3.5 w-px -translate-x-1/2 bg-border" />}
            {event.agent ? <AgentMark tile name={event.who} className="shrink-0" /> : <SwankAvatar name={event.who} className="size-7 shrink-0" />}
            <div className="min-w-0 flex-1 pt-1">
              <p className="flex items-baseline gap-2">
                <span className="min-w-0 flex-1 leading-5">
                  <span className="font-medium">{event.who}</span> <span className="text-muted-foreground">{event.text}</span>
                  {event.to && (
                    <span className="ml-1.5 inline-flex items-center gap-1 rounded-full bg-muted px-2 text-xs">
                      <ArrowRight aria-label="handed to" className="size-3" />
                      {event.to}
                    </span>
                  )}
                </span>
                <time className="text-xs text-muted-foreground tabular-nums">{event.time}</time>
              </p>
              {event.quote && <p className="mt-2 rounded-xl bg-muted/60 px-3 py-2 leading-5">{event.quote}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Card>
  )
}
