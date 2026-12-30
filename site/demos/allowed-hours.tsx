import * as React from "react"

import { AllowedHours } from "@/components/swank/allowed-hours"

export default function Demo() {
  const [value, setValue] = React.useState<[number, number]>([9, 15.5])
  return <AllowedHours className="max-w-md" agent="Finch" value={value} onValueChange={setValue} now={14.25} />
}
