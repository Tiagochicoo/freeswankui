import * as React from "react"

import { TimePicker } from "@/components/swank/time-picker"

export default function Demo() {
  const [start, setStart] = React.useState(570)
  const [end, setEnd] = React.useState(1050)
  return (
    <div className="flex w-full max-w-xs gap-3">
      <TimePicker label="Starts" value={start} onValueChange={setStart} />
      <TimePicker label="Ends" value={end} onValueChange={setEnd} clock={24} />
    </div>
  )
}
