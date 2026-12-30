import * as React from "react"

import { MonthGrid } from "@/components/swank/month-grid"

export default function Demo() {
  const [month, setMonth] = React.useState(() => new Date())
  const [selected, setSelected] = React.useState(() => new Date())
  return (
    <div className="rounded-2xl bg-card p-3 shadow-xs ring-1 ring-border/70">
      <MonthGrid month={month} onMonthChange={setMonth} selected={selected} onSelect={setSelected} />
    </div>
  )
}
