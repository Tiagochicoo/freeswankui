import * as React from "react"

import { MonthGrid } from "@/components/swank/month-grid"

export default function Example() {
  const [month, setMonth] = React.useState(() => new Date(1991, 4, 1))
  const [selected, setSelected] = React.useState(() => new Date(1991, 4, 17))
  return (
    <div className="rounded-2xl bg-card p-3 shadow-xs ring-1 ring-border/70">
      <MonthGrid openTo="years" month={month} onMonthChange={setMonth} selected={selected} onSelect={setSelected} max={new Date()} />
    </div>
  )
}
