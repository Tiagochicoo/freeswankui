import * as React from "react"

import { SegmentedControl } from "@/components/swank/segmented-control"
import { TrendChart } from "@/components/swank/trend-chart"

export default function Demo() {
  const [kind, setKind] = React.useState<"line" | "area" | "bars" | "spark">("area")
  return (
    <div className="w-full space-y-5">
      <SegmentedControl
        label="Chart type"
        options={[
          { value: "line", label: "Line" },
          { value: "area", label: "Area" },
          { value: "bars", label: "Bars" },
          { value: "spark", label: "Sparkline" },
        ]}
        value={kind}
        onValueChange={setKind}
      />
      <TrendChart
        kind={kind}
        title="Orders"
        labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
        values={[42, 51, 47, 63, 70, 58, 74]}
        previous={[38, 41, 45, 50, 57, 54, 61]}
      />
    </div>
  )
}
