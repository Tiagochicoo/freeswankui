import * as React from "react"
import { CalendarDays, Columns3, Rows3 } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { UnderlineTabs } from "@/components/swank/underline-tabs"

const tasks = [
  ["Order paper samples", "To do", "Jan 4"],
  ["Proofread the menu", "In review", "Jan 5"],
  ["Print the window sign", "To do", "Jan 7"],
  ["Book the photographer", "Done", "Dec 28"],
]

export default function Demo() {
  const [tab, setTab] = React.useState<"list" | "board" | "calendar">("list")
  const [key, side] = tab === "board" ? [1, 2] : tab === "calendar" ? [2, 1] : [-1, 2]
  const groups = key < 0 ? [""] : [...new Set(tasks.map((task) => task[key]))]
  return (
    <div className="w-full max-w-md text-[13px]">
      <UnderlineTabs
        label="View"
        value={tab}
        onValueChange={setTab}
        tabs={[
          { value: "list", label: "List", icon: <Rows3 />, count: 4 },
          { value: "board", label: "By stage", icon: <Columns3 /> },
          { value: "calendar", label: "By day", icon: <CalendarDays /> },
        ]}
      />
      <div className="h-52 overflow-hidden pt-1">
        {groups.map((group) => (
          <div key={group} className="flex border-b border-border/60 last:border-0">
            {group && <span className="w-24 shrink-0 py-2.5 text-muted-foreground tabular-nums">{group}</span>}
            <ul className="min-w-0 flex-1">
              {tasks
                .filter((task) => key < 0 || task[key] === group)
                .map((task) => (
                  <li key={task[0]} className="flex h-10 items-center justify-between gap-3">
                    <span className="truncate font-medium">{task[0]}</span>
                    {side === 1 ? <Badge>{task[1]}</Badge> : <span className="text-muted-foreground tabular-nums">{task[2]}</span>}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
