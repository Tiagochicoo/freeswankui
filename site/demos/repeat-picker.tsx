import * as React from "react"

import { RepeatPicker, type RepeatRule } from "@/components/swank/repeat-picker"

export default function Demo() {
  const [rule, setRule] = React.useState<RepeatRule>({ every: 2, unit: "week", days: [2, 5] })
  return (
    <RepeatPicker className="max-w-md" label="Water the office plants" start={new Date(2027, 0, 5, 9, 30)} value={rule} onValueChange={setRule} />
  )
}
