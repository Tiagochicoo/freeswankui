import * as React from "react"

import { Panel, PanelHeader } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { TrendChart } from "@/components/swank/trend-chart"

export default function Demo() {
  const [kind, setKind] = React.useState<"line" | "area" | "bars" | "spark">("area")
  return (
    <Panel className="w-full">
      <PanelHeader
        title="Orders"
        description="405 this week, 59 more than last"
        action={
          <SegmentedControl
            label="Chart type"
            options={[
              { value: "area", label: "Area" },
              { value: "line", label: "Line" },
              { value: "bars", label: "Bars" },
              { value: "spark", label: "Spark" },
            ]}
            value={kind}
            onValueChange={setKind}
          />
        }
      />
      <div className="flex h-66 items-end px-4 pb-4">
        <TrendChart
          legend
          kind={kind}
          height={kind === "spark" ? 120 : 210}
          title="Orders"
          names={["This week", "Last week"]}
          labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          values={[42, 51, 47, 63, 70, 58, 74]}
          previous={[38, 41, 45, 50, 57, 54, 61]}
        />
      </div>
    </Panel>
  )
}
