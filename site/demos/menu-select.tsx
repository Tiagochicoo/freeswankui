import * as React from "react"

import { MenuSelect } from "@/components/swank/menu-select"

export default function Demo() {
  const [value, setValue] = React.useState("This week")
  return <MenuSelect label="Range" options={["Today", "This week", "This month"]} value={value} onValueChange={setValue} />
}
