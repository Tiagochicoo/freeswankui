import * as React from "react"

import { FilterMenu, type Filters } from "@/components/swank/filter-menu"

export default function Demo() {
  const [value, setValue] = React.useState<Filters>({ Status: ["Open"], Priority: ["High"] })
  return (
    <FilterMenu
      value={value}
      onValueChange={setValue}
      groups={[
        { name: "Status", options: ["Open", "Waiting", "Closed"] },
        { name: "Priority", options: ["Low", "Medium", "High"] },
        { name: "Channel", options: ["Email", "Chat", "Phone"] },
      ]}
    />
  )
}
