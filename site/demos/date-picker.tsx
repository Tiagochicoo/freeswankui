import * as React from "react"

import { DatePicker } from "@/components/swank/date-picker"

export default function Demo() {
  const [value, setValue] = React.useState<Date | undefined>(() => new Date())
  return (
    <DatePicker
      className="max-w-64"
      label="First run"
      hint="Weekdays only."
      value={value}
      onValueChange={setValue}
      disabled={(date) => date.getDay() % 6 === 0}
    />
  )
}
