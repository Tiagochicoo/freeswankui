import * as React from "react"

import { type DiningTable, TablePlan, type WaitingParty } from "@/components/swank/table-plan"

export default function Demo() {
  const [tables, setTables] = React.useState<DiningTable[]>([
    { id: "1", name: "1", seats: 2, x: 12, y: 18, shape: "round", state: "eating", party: "Reed", guests: 2, minutes: 48 },
    { id: "2", name: "2", seats: 2, x: 12, y: 47, shape: "round" },
    { id: "3", name: "3", seats: 2, x: 12, y: 78, shape: "round", state: "seated", party: "Varma", guests: 2, minutes: 6 },
    { id: "4", name: "4", seats: 4, x: 34, y: 20, state: "paying", party: "Pinto", guests: 3, minutes: 95 },
    { id: "5", name: "5", seats: 4, x: 34, y: 50, state: "booked", party: "Nyholm", guests: 4, minutes: 25 },
    { id: "6", name: "6", seats: 4, x: 34, y: 80 },
    { id: "7", name: "7", seats: 6, x: 58, y: 33, shape: "round", state: "eating", party: "Okoye", guests: 6, minutes: 72 },
    { id: "8", name: "8", seats: 6, x: 58, y: 74, shape: "round", state: "cleaning" },
    { id: "9", name: "9", seats: 8, x: 81, y: 80, shape: "long" },
  ])
  const [waiting, setWaiting] = React.useState<WaitingParty[]>([
    { id: "a", name: "Tanabe", guests: 2, minutes: 12 },
    { id: "b", name: "Stone", guests: 5, minutes: 8 },
    { id: "c", name: "Beck", guests: 4, minutes: 3 },
  ])
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <TablePlan
        tables={tables}
        onTablesChange={setTables}
        waiting={waiting}
        onWaitingChange={setWaiting}
        fixtures={[
          { label: "Bar", x: 78, y: 6, width: 18, height: 12 },
          { label: "Kitchen", x: 91, y: 26, width: 5, height: 34 },
        ]}
      />
    </div>
  )
}
