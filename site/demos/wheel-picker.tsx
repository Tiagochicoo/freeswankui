import * as React from "react"

import { type WheelColumn, WheelPicker } from "@/components/swank/wheel-picker"

const numbers = (to: number, by = 1) =>
  Array.from({ length: Math.ceil(to / by) }, (_, i) => ({ value: String(i * by), label: String(i * by).padStart(2, "0") }))
const columns: WheelColumn[] = [
  { id: "hour", label: "Hours", unit: "h", options: numbers(24) },
  { id: "minute", label: "Minutes", unit: "min", options: numbers(60, 5) },
]

export default function Demo() {
  const [time, setTime] = React.useState<Record<string, string>>({ hour: "7", minute: "30" })
  return (
    <div className="w-full max-w-xs space-y-3 text-center text-[13px]">
      <WheelPicker label="Baking time" columns={columns} value={time} onValueChange={setTime} />
      <p role="status" className="text-muted-foreground">
        Ready in {time.hour} hours and {time.minute} minutes
      </p>
    </div>
  )
}
