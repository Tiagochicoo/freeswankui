import * as React from "react"

import { Badge } from "@/components/swank/badge"
import { Panel, PanelFooter, PanelHeader } from "@/components/swank/panel"
import { type Lane, TimeLanes } from "@/components/swank/time-lanes"

const lanes: Lane[] = [
  {
    id: "1",
    label: "Design",
    detail: "Ana Beck",
    bars: [
      { id: "a", start: 0, end: 3, label: "Mockups", tone: "violet", progress: 1 },
      { id: "d", start: 6.6, end: 8.4, label: "Polish", tone: "violet", ghost: true },
    ],
  },
  { id: "2", label: "Build", detail: "Idris Kaplan", bars: [{ id: "b", start: 3.4, end: 7.5, label: "Pages and forms", progress: 0.65 }] },
  { id: "3", label: "Words", detail: "Leela Varma", bars: [{ id: "e", start: 2, end: 5.6, label: "Help pages", tone: "amber", progress: 1 }] },
  { id: "4", label: "Launch", detail: "Mina Okoye", bars: [{ id: "c", start: 8, end: 9.8, label: "Go live", tone: "green", ghost: true }] },
]

export default function Demo() {
  const [selected, setSelected] = React.useState("b")
  const lane = lanes.find((row) => row.bars.some((bar) => bar.id === selected))!
  const bar = lane.bars.find((item) => item.id === selected)!
  return (
    <Panel className="w-full">
      <PanelHeader
        title="Launch plan"
        description="Ten days, four people"
        action={
          <Badge tone="green" dot>
            On time
          </Badge>
        }
      />
      <div className="border-t border-border/70 px-4 pt-3">
        <TimeLanes
          label="Launch plan"
          start={0}
          end={10}
          now={6.2}
          formatTick={(value) => `Day ${Math.floor(value + 1)}`}
          ticks={[0, 2, 4, 6, 8]}
          selected={selected}
          onSelect={setSelected}
          labelWidth={104}
          links={[
            ["a", "b"],
            ["b", "c"],
          ]}
          lanes={lanes}
        />
      </div>
      <PanelFooter>
        <span className="min-w-0 truncate">
          <span className="font-medium text-foreground">{bar.label}</span>, {lane.detail}
        </span>
        <span className="shrink-0 tabular-nums">{bar.progress === undefined ? "Not started" : `${bar.progress * 100}% done`}</span>
      </PanelFooter>
    </Panel>
  )
}
