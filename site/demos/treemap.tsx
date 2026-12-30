import * as React from "react"

import { Panel, PanelHeader } from "@/components/swank/panel"
import { Treemap } from "@/components/swank/treemap"

export default function Demo() {
  const [selected, setSelected] = React.useState("bread")
  return (
    <Panel className="w-full">
      <PanelHeader title="Sales by product" description="$215k this quarter, bread is still the biggest" />
      <Treemap
        className="mx-4 mb-4 w-auto"
        label="Sales by product"
        format={(value) => `$${value}k`}
        selected={selected}
        onSelect={setSelected}
        items={[
          { id: "bread", label: "Bread", value: 84 },
          { id: "pastry", label: "Pastry", value: 52 },
          { id: "coffee", label: "Coffee", value: 38 },
          { id: "events", label: "Events", value: 21 },
          { id: "gifts", label: "Gift cards", value: 12 },
          { id: "tea", label: "Tea", value: 8 },
        ]}
      />
    </Panel>
  )
}
