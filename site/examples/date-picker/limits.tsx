import * as React from "react"

import { DatePicker } from "@/components/swank/date-picker"
import { addDays, addMonths } from "@/components/swank/month-grid"

export default function Example() {
  const [value, setValue] = React.useState<Date | undefined>(() => addDays(new Date(), 1))
  return (
    <DatePicker
      className="max-w-64"
      label="Delivery day"
      hint="From tomorrow, up to three months ahead."
      min={addDays(new Date(), 1)}
      max={addMonths(new Date(), 3)}
      value={value}
      onValueChange={setValue}
    />
  )
}
