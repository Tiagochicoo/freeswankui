import * as React from "react"

import { ContributionChart } from "@/components/swank/contribution-chart"
import { Panel } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"

const values = Array.from({ length: 364 }, (_, i) =>
  i % 7 > 4 ? (i * 7) % 3 : Math.max(0, Math.round(6 + 5 * Math.sin(i / 21) + ((i * 37) % 9) - 5))
)
const today = new Date()
export default function Demo() {
  const [view, setView] = React.useState<"grid" | "bars">("grid")
  return (
    <Panel className="w-full p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-medium">Activity</h3>
        <SegmentedControl
          label="View"
          options={[
            { value: "grid", label: "Grid" },
            { value: "bars", label: "3D bars" },
          ]}
          value={view}
          onValueChange={setView}
        />
      </div>
      <ContributionChart unit="commits" title="commits this year" values={values} end={today} view={view} />
    </Panel>
  )
}
