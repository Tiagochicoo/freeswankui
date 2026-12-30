import * as React from "react"

import { DatePicker } from "@/components/swank/date-picker"

export default function Example() {
  const [born, setBorn] = React.useState<Date>()
  const today = new Date()
  const age = born && today.getFullYear() - born.getFullYear() - (today < new Date(today.getFullYear(), born.getMonth(), born.getDate()) ? 1 : 0)
  return (
    <DatePicker
      className="max-w-64"
      label="Date of birth"
      hint={age === undefined ? "As it is on your passport." : `${age} years old`}
      placeholder="Pick your birth date"
      openTo="years"
      defaultMonth={new Date(today.getFullYear() - 35, 0, 1)}
      min={new Date(today.getFullYear() - 120, 0, 1)}
      max={today}
      value={born}
      onValueChange={setBorn}
    />
  )
}
