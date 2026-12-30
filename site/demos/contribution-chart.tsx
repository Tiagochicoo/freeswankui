import * as React from "react"

import { ContributionChart } from "@/components/swank/contribution-chart"
import { SegmentedControl } from "@/components/swank/segmented-control"

const values = Array.from({ length: 364 }, (_, i) =>
  i % 7 > 4 ? (i * 7) % 3 : Math.max(0, Math.round(6 + 5 * Math.sin(i / 21) + ((i * 37) % 9) - 5))
)
export default function Demo() {
  const [view, setView] = React.useState<"grid" | "bars">("grid")
  return (
    <div className="w-full space-y-4">
      <SegmentedControl
        label="View"
        options={[
          { value: "grid", label: "Grid" },
          { value: "bars", label: "3D bars" },
        ]}
        value={view}
        onValueChange={setView}
      />
      <ContributionChart title="commits this year" values={values} end={new Date()} view={view} />
    </div>
  )
}
