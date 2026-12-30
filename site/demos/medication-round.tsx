import * as React from "react"

import { SwankAvatar } from "@/components/swank/avatar"
import { type DoseEntry, MedicationRound, type Medicine } from "@/components/swank/medication-round"

const medicines: Medicine[] = [
  { id: "a", name: "Medicine A", dose: "5 mg", route: "By mouth", times: [480, 1200], check: "Check pulse first" },
  { id: "b", name: "Medicine B", dose: "500 mg", route: "By mouth", times: [480, 720, 1080] },
  { id: "c", name: "Medicine C", dose: "1 g", route: "Into a vein", times: [360, 840, 1320] },
  { id: "d", name: "Eye drops", dose: "1 drop", route: "Left eye", times: [480, 840, 1200] },
  { id: "e", name: "Medicine E", dose: "400 mg", route: "By mouth", asNeeded: { gap: 6, most: 3, for: "For pain" } },
]

export default function Demo() {
  const [entries, setEntries] = React.useState<DoseEntry[]>([
    { medicine: "c", planned: 360, outcome: "given", at: 368, by: "Britt" },
    { medicine: "a", planned: 480, outcome: "given", at: 484, by: "Mina" },
    { medicine: "b", planned: 480, outcome: "given", at: 485, by: "Mina" },
    { medicine: "d", planned: 480, outcome: "refused", at: 490, by: "Mina", reason: "Asleep" },
    { medicine: "e", outcome: "given", at: 455, by: "Britt" },
  ])
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <div className="mb-3 flex items-center gap-3">
        <SwankAvatar name="Romy Keller" className="size-9" />
        <div className="min-w-0">
          <h3 className="text-sm font-semibold">Room 12, Romy Keller</h3>
          <p className="text-xs text-muted-foreground">Sample patient with made-up medicines</p>
        </div>
      </div>
      <MedicationRound label="Doses today" medicines={medicines} entries={entries} onEntriesChange={setEntries} now={822} by="Mina" />
    </div>
  )
}
