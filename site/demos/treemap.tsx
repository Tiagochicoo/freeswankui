import * as React from "react"

import { Treemap } from "@/components/swank/treemap"

export default function Demo() {
  const [selected, setSelected] = React.useState("bread")
  return (
    <Treemap
      className="max-w-md"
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
  )
}
