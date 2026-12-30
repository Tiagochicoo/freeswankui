import * as React from "react"

import { TimePicker } from "@/components/swank/time-picker"

export default function Demo() {
  const [start, setStart] = React.useState(570)
  const [end, setEnd] = React.useState(1050)
  return (
    <div className="flex w-full max-w-sm gap-3">
      <TimePicker className="min-w-0 flex-1" label="Starts" value={start} onValueChange={setStart} />
      <TimePicker className="min-w-0 flex-1" label="Ends" value={end} onValueChange={setEnd} clock={24} />
    </div>
  )
}
