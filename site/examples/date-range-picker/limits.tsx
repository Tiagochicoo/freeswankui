import * as React from "react"

import { DateRangePicker } from "@/components/swank/date-range-picker"
import { addDays, addMonths } from "@/components/swank/month-grid"

export default function Example() {
  const [value, setValue] = React.useState(() => ({ start: addDays(new Date(), -89), end: new Date() }))
  return <DateRangePicker value={value} onValueChange={setValue} min={addMonths(new Date(), -24)} max={new Date()} />
}
