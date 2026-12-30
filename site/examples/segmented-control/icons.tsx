import * as React from "react"
import { LayoutGrid, List } from "lucide-react"

import { SegmentedControl } from "@/components/swank/segmented-control"

export default function Example() {
  const [layout, setLayout] = React.useState<"list" | "grid">("list")
  const [filter, setFilter] = React.useState<"all" | "open">("all")
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <SegmentedControl
        label="Layout"
        value={layout}
        onValueChange={setLayout}
        options={[
          { value: "list", label: <><List className="size-3.5" />List</> },
          { value: "grid", label: <><LayoutGrid className="size-3.5" />Grid</> },
        ]}
      />
      <SegmentedControl
        label="Filter"
        value={filter}
        onValueChange={setFilter}
        options={[
          { value: "all", label: "All" },
          { value: "open", label: <>Open <span className="text-muted-foreground tabular-nums">4</span></> },
        ]}
      />
    </div>
  )
}
