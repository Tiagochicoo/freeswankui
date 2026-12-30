import * as React from "react"

import { Panel, PanelHeader } from "@/components/swank/panel"
import { Sparkline } from "@/components/swank/sparkline"

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const rows = [
  { name: "Orders", unit: (v: number) => v.toLocaleString("en-US"), values: [312, 348, 331, 402, 389, 447, 486] },
  { name: "Average basket", unit: (v: number) => `$${v.toFixed(2)}`, values: [38.2, 37.9, 39.4, 38.8, 40.6, 41.1, 42.5] },
  { name: "Returns", unit: String, values: [19, 17, 18, 14, 15, 11, 9], color: "text-emerald-600 dark:text-emerald-400" },
  { name: "Waiting tickets", unit: String, values: [6, 9, 8, 13, 12, 17, 21], color: "text-red-600 dark:text-red-400", goal: 10 },
]

function Row({ name, unit, values, color, goal }: (typeof rows)[number]) {
  const [at, setAt] = React.useState<number | null>(null)
  return (
    <li className="grid h-14 grid-cols-[1fr_7rem_5rem] items-center gap-4 px-4">
      <span className="truncate font-medium">{name}</span>
      <Sparkline
        label={`${name}, last 7 days`}
        values={values}
        baseline={goal}
        active={at}
        onActiveChange={setAt}
        className={`h-9 w-full ${color ?? ""}`}
      />
      <span className="text-right leading-4">
        <span className="block font-medium tabular-nums">{unit(values[at ?? 6])}</span>
        <span className="text-xs text-muted-foreground">{at === null ? "today" : days[at]}</span>
      </span>
    </li>
  )
}

export default function Demo() {
  return (
    <Panel className="w-full max-w-md text-[13px]">
      <PanelHeader title="Shop at a glance" description="Point at a line to read a day" />
      <ul className="divide-y divide-border/70 border-t border-border/70">
        {rows.map((row) => (
          <Row key={row.name} {...row} />
        ))}
      </ul>
    </Panel>
  )
}
