import * as React from "react"

import { KpiChart } from "@/components/swank/kpi-chart"
import { SegmentedControl } from "@/components/swank/segmented-control"

const data = { Day: [12, 18, 15, 22, 19, 27, 24, 31], Week: [80, 96, 104, 98, 121, 130, 142, 155], Month: [310, 342, 338, 390, 421, 467, 502, 548] }
export default function Demo() {
  const [range, setRange] = React.useState<keyof typeof data>("Week")
  const values = data[range]
  return (
    <KpiChart
      title="Active users"
      value={(values.at(-1)! * 10).toLocaleString("en-US")}
      change={9.2}
      comparison="vs. the period before"
      action={<SegmentedControl label="Range" options={["Day", "Week", "Month"]} value={range} onValueChange={setRange} />}
      labels={values.map((_, i) => `${range} ${i + 1}`)}
      series={[
        { label: "Web", values },
        { label: "Mobile", values: values.map((v, i) => Math.round(v * (0.45 + i * 0.03))) },
      ]}
    />
  )
}
