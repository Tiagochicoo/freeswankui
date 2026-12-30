import * as React from "react"

import { DateRangePanel, DateRangePicker } from "@/components/swank/date-range-picker"
import { addDays } from "@/components/swank/month-grid"
import { lifted } from "@/components/swank/popover"

export default function Demo() {
  const [value, setValue] = React.useState(() => ({ start: addDays(new Date(), -29), end: new Date() }))
  return (
    <div className="flex max-w-full flex-col items-center gap-4">
      <DateRangePicker value={value} onValueChange={setValue} />
      <DateRangePanel value={value} onApply={setValue} className={lifted} />
    </div>
  )
}
