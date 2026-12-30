import * as React from "react"

import { BarChart } from "@/components/swank/bar-chart"
import { LineChart } from "@/components/swank/line-chart"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"

const kinds = [
  { value: "area", label: "Area" },
  { value: "line", label: "Line" },
  { value: "bars", label: "Bars" },
  { value: "spark", label: "Spark" },
] as const

const orders = {
  title: "Orders",
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  series: [
    { label: "This week", values: [42, 51, 47, 63, 70, 58, 74] },
    { label: "Last week", values: [38, 41, 45, 50, 57, 54, 61], dashed: true, color: "var(--muted-foreground)" },
  ],
}

export default function Example() {
  const [kind, setKind] = React.useState<(typeof kinds)[number]["value"]>("area")
  return (
    <Panel className="w-full">
      <PanelHeader
        title="Orders"
        description="405 this week, 59 more than last"
        action={<SegmentedControl label="Chart type" options={[...kinds]} value={kind} onValueChange={setKind} />}
      />
      <div className="flex h-66 items-end px-4 pb-4">
        {kind === "spark" ? (
          <LineChart bare height={210} title="Orders this week" labels={orders.labels} series={orders.series.slice(0, 1)} />
        ) : kind === "bars" ? (
          <BarChart legend height={210} {...orders} />
        ) : (
          <LineChart legend height={210} area={kind === "area"} {...orders} />
        )}
      </div>
    </Panel>
  )
}
