import * as React from "react"

import { SegmentedControl } from "@/components/swank/segmented-control"

const visits: Record<string, [string, string, number[]]> = {
  Day: ["1,204", "today", [12, 9, 7, 10, 18, 34, 52, 61, 58, 66, 49, 30]],
  Week: ["8,931", "in the last 7 days", [41, 48, 45, 62, 70, 38, 33]],
  Month: ["36,480", "in the last 30 days", [30, 34, 29, 41, 46, 44, 52, 50, 61, 58, 66, 72, 69, 78, 74]],
}

export default function Demo() {
  const [value, setValue] = React.useState("Week")
  const [count, when, bars] = visits[value]
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70">
      <div className="flex items-center justify-between gap-3">
        <SegmentedControl label="Period" options={["Day", "Week", "Month"]} value={value} onValueChange={setValue} />
        <a href="#" className="relative rounded-sm text-xs after:absolute after:-inset-x-2 after:-inset-y-3 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
          Full report
        </a>
      </div>
      <p className="mt-5 text-2xl font-semibold tracking-tight tabular-nums">{count}</p>
      <p className="text-muted-foreground">visits {when}</p>
      <div aria-hidden className="mt-4 flex h-20 items-end gap-1">
        {bars.map((bar, i) => (
          <span key={i} className="flex-1 rounded-t-[3px] bg-foreground/12 last:bg-brand-600 dark:last:bg-brand-500" style={{ height: `${bar}%` }} />
        ))}
      </div>
    </div>
  )
}
