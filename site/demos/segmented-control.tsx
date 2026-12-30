import * as React from "react"

import { SegmentedControl } from "@/components/swank/segmented-control"

export default function Demo() {
  const [value, setValue] = React.useState("Week")
  return <SegmentedControl label="View" options={["Day", "Week", "Month"]} value={value} onValueChange={setValue} />
}
