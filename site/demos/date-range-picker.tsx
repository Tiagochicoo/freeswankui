import * as React from "react"

import { DateRangePanel, DateRangePicker } from "@/components/swank/date-range-picker"
import { addDays } from "@/components/swank/month-grid"

export default function Demo() {
  const [value, setValue] = React.useState(() => ({ start: addDays(new Date(), -29), end: new Date() }))
  return (
    <div className="flex flex-col items-center gap-4">
      <DateRangePicker value={value} onValueChange={setValue} />
      <DateRangePanel value={value} onApply={setValue} className="shadow-lg ring-1 ring-border" />
    </div>
  )
}
